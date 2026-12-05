"""Compatibility entry point: build the three consultancy profiles, not the retired CV."""
import pathlib, subprocess, sys
root=pathlib.Path(__file__).resolve().parents[1]
subprocess.run([sys.executable,str(root/'tools/build-consultancy-profiles.py')],check=True)
subprocess.run(['node',str(root/'frontend/scripts/print-consultancy-profiles.cjs')],check=True)
