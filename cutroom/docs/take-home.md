# Cutroom
## An editorial interface experiment for Runway Labs

Andrew Ulloa · Self-initiated take-home for the Prototype Researcher role

### Research question

Can an editor use generative video to solve a problem at a cut and judge the result without leaving the sequence?

Runway's Aleph 2.0 can apply a targeted edit across shots, and Runway Workflows makes generative operations composable. Cutroom explores a different interaction surface for those capabilities. The editor marks the point in time that needs work, expresses an editorial intention, and evaluates the result against the shots around it. [Aleph 2.0](https://runway.com/product/aleph-2) · [Runway Workflows](https://runway.com/workflows)

### Prototype slice

Start with a short scene already in the timeline. Two shots almost join, but the action jumps at the cut. In the proposed demo, the editor selects that seam, asks for an option that carries the motion through, and plays the original and proposed edits using the same lead-in and tail. The editor can accept the change for that span or return to the original.

The demo will use prepared footage and prepared alternatives to make the interaction repeatable. Label the simulated step in the workspace. The first build includes a workspace shell, a source bin, a storyboard preview, and a frame-addressed timeline with split and undo.

### What to learn

Give a video editor the scene and ask them to smooth the jump. Observe whether they target the intended cut without coaching, understand which frames a proposal affects, and can compare and reverse the result. Ask which version they would keep and what drove that choice. Capture the rough edges alongside a short screen recording of the completed interaction.

### Why this role

The interaction is a functional experiment in how emerging video capabilities might show up inside a familiar creative practice. The deliverable pairs a focused browser prototype with a short demo and a clear statement of what the experiment can teach. [Runway Prototype Researcher posting](https://jobs.ashbyhq.com/runway-ml/d8afa330-e713-4a2d-833b-cd2e4c6e0fcc)

### Prototype constraints

The prototype runs locally. On Home, select **Edit in Timeline** to open the sample sequence in Agent’s Cut view. The reference is a 14-inch MacBook Pro at a 1512 × 982 CSS-pixel viewport. From 1024 CSS px up, the source bin and viewer sit side by side. At smaller widths, the interface stacks and the timeline remains operable. Light and dark themes share the same layout and controls.
