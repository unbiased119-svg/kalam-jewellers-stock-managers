"""Enable HTTP only for the app's private-LAN connection to the shop PC."""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

manifest = Path(sys.argv[1])
if not manifest.is_file():
    raise SystemExit(f"Android manifest not found: {manifest}")

ET.register_namespace("android", "http://schemas.android.com/apk/res/android")
tree = ET.parse(manifest)
root = tree.getroot()
application = root.find("application")
if application is None:
    raise SystemExit("AndroidManifest.xml has no <application> element")

android = "{http://schemas.android.com/apk/res/android}"
application.set(android + "usesCleartextTraffic", "true")
tree.write(manifest, encoding="utf-8", xml_declaration=True)
print(f"Enabled private-LAN HTTP for {manifest}")
