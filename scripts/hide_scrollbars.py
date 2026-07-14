import os

def main():
    css_snippet = """  <style>
    /* Ocultar barra de desplazamiento interna en Wix/iframe */
    html, body {
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }
    html::-webkit-scrollbar, body::-webkit-scrollbar {
      display: none !important;
    }
  </style>\n"""

    files = [f for f in os.listdir(".") if f.endswith(".html")]
    for filename in files:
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

        # If the snippet is already present, don't insert it again
        if "Ocultar barra de desplazamiento interna en Wix/iframe" in content:
            print(f"Skipping {filename}: already has scrollbar hiding CSS.")
            continue

        # Insert right before </head>
        if "</head>" in content:
            content = content.replace("</head>", f"{css_snippet}</head>")
            print(f"Added scrollbar hiding CSS to: {filename} ({encoding_used})")
            with open(filename, "w", encoding=encoding_used) as f:
                f.write(content)
        else:
            print(f"WARNING: </head> not found in {filename}!")

if __name__ == "__main__":
    main()
