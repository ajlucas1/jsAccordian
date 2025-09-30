const accordionContainer = document.querySelector(".accordion-container");

const data = {
  sections: [
    {
      value: "html",
      title: "HTML",
      contents:
        "The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.",
    },
    {
      value: "css",
      title: "CSS",
      contents:
        "Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML.",
    },
    {
      value: "javascript",
      title: "JavaScript",
      contents:
        "JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.",
    },
  ],
};

function accordion(rootEl, { sections }) {
  function init() {
    const accordionSections = document.createDocumentFragment();

    sections.forEach(({ value, title, contents }) => {
      const accordionSection = document.createElement("div");
      accordionSection.classList.add("accordion-item");

      const accordianTitleBtn = document.createElement("button");
      accordianTitleBtn.classList.add("accordion-item-title");
      accordianTitleBtn.type = "button";
      accordianTitleBtn.setAttribute("data-value", value);

      const accordianIcon = document.createElement("span");
      accordianIcon.classList.add("accordion-icon");
      accordianIcon.setAttribute("aria-hidden", "true");

      accordianTitleBtn.append(title, accordianIcon);

      const accordionSectionContents = document.createElement("div");
      accordionSectionContents.classList.add("accordion-item-contents");
      accordionSectionContents.hidden = true;
      accordionSectionContents.textContent = contents;

      accordionSection.append(accordianTitleBtn, accordionSectionContents);
      accordionSections.append(accordionSection);
    });

    rootEl.append(accordionSections);
  }

  function handleEvents() {
    rootEl.addEventListener("click", (e) => {
      const target = e.target;

      if (
        target.tagName !== "BUTTON" ||
        !target.classList.contains("accordion-item-title")
      )
        return;
      const icon = target.querySelector(".accordion-icon");
      icon.classList.toggle("accordion-icon--rotated");
      const accordionContents = target.nextSibling;
      accordionContents.hidden = !accordionContents.hidden;
    });
  }

  init();
  handleEvents();
}

accordion(accordionContainer, data);
