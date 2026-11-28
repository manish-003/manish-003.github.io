#!/bin/sh
# Builds resume/resume.tex into public/Manish_S_N_Resume.pdf (needs tectonic on PATH).
set -e
cd "$(dirname "$0")/../resume"
tectonic resume.tex
mv resume.pdf ../public/Manish_S_N_Resume.pdf
