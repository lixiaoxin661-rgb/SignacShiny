(function () {
  "use strict";

  var uploadIds = [
    "fileMatrix",
    "fileFragments",
    "fileFragmentsTbi",
    "fileSinglecell"
  ];

  // Shiny's native fileInput controls the progress bar.
  // Notify the server when an upload is being replaced.
  document.addEventListener("change", function (event) {
    var input = event.target;

    if (!input ||
        uploadIds.indexOf(input.id) < 0 ||
        !input.files ||
        !input.files.length) {
      return;
    }

    if (window.Shiny &&
        typeof Shiny.setInputValue === "function") {

      Shiny.setInputValue(
        "upload_started",
        input.id,
        { priority: "event" }
      );
    }
  }, true);
})();
