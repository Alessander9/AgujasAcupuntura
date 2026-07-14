import os
import re

def main():
    # 1. Read index.html
    with open("index.html", "r", encoding="utf-8") as f:
        index_content = f.read()

    # Extract navbar HTML
    nav_start_idx = index_content.find("<!-- NAVBAR -->")
    if nav_start_idx == -1:
        print("Could not find <!-- NAVBAR --> in index.html")
        return
    nav_end_idx = index_content.find("</nav>", nav_start_idx) + 6
    navbar_html = index_content[nav_start_idx:nav_end_idx]

    # Extract navbar JS
    js_start_token = 'const menuToggle = document.getElementById("menuToggle");'
    js_end_token = 'desktopSesionPanel?.addEventListener("click", (e) => e.stopPropagation());'
    
    js_start_idx = index_content.find(js_start_token)
    if js_start_idx == -1:
        print("Could not find start JS token in index.html")
        return
    js_end_idx = index_content.find(js_end_token, js_start_idx) + len(js_end_token)
    navbar_js = index_content[js_start_idx:js_end_idx]

    print(f"Extracted Navbar HTML (Length: {len(navbar_html)})")
    print(f"Extracted Navbar JS (Length: {len(navbar_js)})")

    # 2. Process all other HTML files in current folder
    files = [f for f in os.listdir(".") if f.endswith(".html") and f != "index.html"]
    
    for filename in files:
        # Read the file
        content = None
        encoding_used = "utf-8"
        try:
            with open(filename, "r", encoding="utf-8") as f:
                content = f.read()
        except UnicodeDecodeError:
            try:
                with open(filename, "r", encoding="utf-16") as f:
                    content = f.read()
                encoding_used = "utf-16"
            except Exception as e:
                print(f"Could not read {filename}: {e}")
                continue

        if not content:
            continue

        print(f"Processing: {filename} ({encoding_used})")

        # A. Replace Navbar HTML
        html_pattern = r"(?s)<nav\s+id=\"navbar\"[^>]*>.*?</nav>"
        if re.search(html_pattern, content):
            content = re.sub(html_pattern, navbar_html, content)
            print("  -> Replaced HTML")
        else:
            print("  -> WARNING: Navbar HTML not found!")

        # B. Replace Navbar JS in the script containing menuToggle
        script_matches = list(re.finditer(r"(?s)<script\b[^>]*>(.*?)</script>", content))
        
        replaced_js = False
        for match in script_matches:
            script_content = match.group(1)
            # Find if this script tag contains menuToggle
            if "menuToggle" in script_content:
                # Find start token of navbar JS block inside script_content
                start_marker = "const menuToggle ="
                start_idx_in_script = script_content.find(start_marker)
                if start_idx_in_script == -1:
                    continue
                
                # Replace from start_idx_in_script to the end of the script_content
                new_script_content = script_content[:start_idx_in_script] + "\n    " + navbar_js + "\n  "
                
                # Replace this script tag's content in the main content string
                full_match_str = match.group(0)
                tag_start = full_match_str.find(">") + 1
                new_full_match_str = full_match_str[:tag_start] + new_script_content + "</script>"
                
                content = content.replace(full_match_str, new_full_match_str)
                print("  -> Replaced JS navbar block inside script tag")
                replaced_js = True
                break
                
        if not replaced_js:
            if "<script>" in content:
                content = content.replace("<script>", f"<script>\n    {navbar_js}\n")
                print("  -> Inserted JS block at <script> start (Fallback)")
            else:
                print("  -> WARNING: No <script> found!")

        # Save back in original encoding
        with open(filename, "w", encoding=encoding_used) as f:
            f.write(content)

    print("Navbar standardization completed successfully on all subpages!")

if __name__ == "__main__":
    main()
