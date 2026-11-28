# Check that two scenes join seamlessly: the LAST frame of scene N and the FIRST frame of
# scene N+1 must be the same colour (my transition covers the whole screen with the same red).
# Usage:  python3 check_cuts.py out/S01.mp4 out/S02.mp4 ...
import subprocess, sys

def pixel(args):
    # decode ONE frame, shrink it to 2x2 pixels, read the first pixel as (R, G, B)
    r = subprocess.run(["ffmpeg", "-v", "error", "-y"] + args +
                       ["-frames:v", "1", "-vf", "scale=2:2", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                      capture_output=True)
    return tuple(r.stdout[:3])

for path in sys.argv[1:]:
    first = pixel(["-i", path])                       # first frame
    last = pixel(["-sseof", "-0.04", "-i", path])     # a frame 0.04 s before the end
    print(path, "first =", first, "last =", last)
