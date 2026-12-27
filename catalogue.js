/*
 * Doom Duck Labs · public catalogue
 *
 * Edit the text inside quotation marks. To release an experiment, paste its
 * full Printables model page URL between the empty quotes after printables.
 * A blank or unrecognised link keeps the card blacked out on the website.
 *
 * One experiment = one listing, including all its parts. Keep the IDs stable.
 * This is public data. Never put passwords, tokens or private links here.
 */
window.DDL = {
  institute: "Institute for Applied Duck Engineering",
  headline: "Unnecessary advancements in bipedal technology.",
  introduction: "3D print files and software for Microduck.",
  hardwareTitle: "Mechanical systems",
  softwareTitle: "Software",
  softwareEmpty: "No public releases yet. Approved tools will open on Hugging Face.",
  releasePending: "Release pending",
  footer: "Funding source undisclosed.",

  experiments: [
    {
      id: "DDL-001",
      name: "Alpine Warfare",
      label: "Skis",
      line: "Braking is left to the terrain.",
      division: "Directorate of Uncontrolled Descent",
      abstract: "A pair of clip-on skis for Microduck. Both skis point in the same direction. This concludes the steering provision.",
      includes: "Two skis",
      drawings: [
        { label: "Ski", file: "ski.svg", length: "158.5 mm" }
      ],
      printables: "https://www.printables.com/model/1980211-clip-on-skis-for-microduck-ddl-001"
    },
    {
      id: "DDL-002",
      pending: { title: "Xxxxxxxx Xxxxxxxx", line: "The duck declined to comment." },
      name: "Jurassic Regression",
      label: "T. rex arms + holder",
      line: "Reach limited by design.",
      division: "Bureau of Vestigial Robotics",
      abstract: "Two short forearms attach to a single holder. Objects placed just beyond reach will remain there.",
      includes: "Two T. rex arms and one holder",
      drawings: [
        { label: "Arm", file: "arm.svg", length: "63.3 mm" },
        { label: "Holder", file: "holder.svg", length: "84 mm" }
      ],
      printables: ""
    },
    {
      id: "DDL-003",
      pending: { title: "Xxxxxxx Xxxxxx", line: "Even the deadline is classified." },
      about: "The committee responsible for deciding whether a duck needs eyebrows has yet to reach a unanimous decision.",
      name: "Hostile Intent",
      label: "Eyebrows + clip",
      line: "Disapproval is now permanent.",
      division: "Office of Nonverbal Deterrence",
      abstract: "Two eyebrows mount on a single clip. The angle of the brows allows Microduck to issue a formal objection without moving.",
      includes: "Two eyebrows and one clip",
      drawings: [
        { label: "Eyebrow", file: "brow.svg", length: "37.8 mm" },
        { label: "Clip", file: "clip.svg", length: "52.0 mm" }
      ],
      printables: ""
    }
  ],

  // Add a row per release. Remove the leading // and fill in all three values.
  software: [
    // { name: "", description: "", huggingFace: "" },
  ],

  about: [
    "Doom Duck Labs develops printable modifications and software for Microduck.",
    "Each experiment has one record. When released, the record leads to the current files on Printables. Software is published on Hugging Face."
  ],

  observationsEmpty: "No field observations have been filed. Share your print as a Make on Printables.",
  // Optional. Only add observations you have permission to publish.
  observations: [
    // { experiment: "DDL-001", researcher: "", location: "", material: "", note: "" },
  ]
};

