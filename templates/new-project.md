---
# Copy this whole file to _projects/your-project-name.md
# The filename is the URL: your-project-name.md -> /projects/your-project-name/
# Use lowercase letters and hyphens. Do not start the filename with _.
layout: project
title: "Project title"
date: 2026-01-15
date_is_placeholder: true
placeholder: true
summary: "One sentence: what it is, and what it does."
tags:
  - 3D printing
# Other tags you can use: Arduino, Raspberry Pi, Robotics, CAD
# You can add a new tag. It shows up as its own filter button.
# Do not put a | character in a tag.
cover: /assets/images/projects/your-project-name/cover.jpg
cover_alt: "Describe the photo. Say what is in frame."
cover_caption: "Optional caption under the photo."
# video: "https://www.youtube.com/watch?v=VIDEO_ID"
# video: /assets/images/projects/your-project-name/demo.mp4
# stl: "https://github.com/jackuar78/your-repo"
# code: "https://github.com/jackuar78/your-repo"
# published: false
---

## Problem / idea

> TODO: What were you trying to make, or what problem were you solving? Write it in your own words.

## How it works

> TODO: Explain the build so a reader can follow it. What moves, what holds it, and how you use it. Add photos.

## Parts

<div class="table-scroll" markdown="1">

| Part | Qty | Notes |
| --- | --- | --- |
| TODO | TODO | Only list parts you actually used. |

</div>

## Wiring and electronics

> TODO: Describe the circuit in your own words, or add a photo of the wiring. Use the real connections. Delete this section if the build has no electronics.

## Key code

```cpp
// TODO: Replace this sample with code from the build.
// Delete this section if the build has no program.
// The sample below is only here to show highlighting. It is not from a real project.

void setup() {
  // runs once when the board starts
}

void loop() {
  // runs over and over
}
```

A Python block works the same way:

```python
# TODO: delete this sample if you did not write Python for the build.
def main():
    pass
```

## CAD and STL files

> TODO: Say whether you modeled it, edited a file, or printed it as-is. Put a shareable link in `stl:` above.

## What went wrong, and what I learned

> TODO: One real failure and what you changed after it.

## What's next

> TODO: What you want the next version to do.

When the page is ready, set `placeholder: false`, put the real day in `date`, and delete the line `date_is_placeholder: true`.
