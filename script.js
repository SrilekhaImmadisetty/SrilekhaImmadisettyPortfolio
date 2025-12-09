function setTheme(mode) {
  if (mode === "light") {
    document.getElementById("theme-style").href = "default.css";
    document.getElementById('github').style.fill="black";
    //document.getElementById('codesandbox').style.fill="black";
    //document.getElementById('codepen').style.fill="black";
  }

  if (mode === "blue") {
    document.getElementById("theme-style").href = "blue.css";
    document.getElementById('github').style.fill="white";
    //document.getElementById('codesandbox').style.fill="white";
    //document.getElementById('codepen').style.fill="white";
  }

  if (mode === "green") {
    document.getElementById("theme-style").href = "green.css";
    document.getElementById('github').style.fill="black";
    //document.getElementById('codesandbox').style.fill="black";
    //document.getElementById('codepen').style.fill="black";
  }

  if (mode === "purple") {
    document.getElementById("theme-style").href = "purple.css";
    document.getElementById('github').style.fill="white";
    //document.getElementById('codesandbox').style.fill="black";
    //document.getElementById('codepen').style.fill="white";
  }
  localStorage.setItem("theme", mode);
}

let theme = localStorage.getItem("theme");

// Fetching the theme from the local storage if available
if (theme) setTheme(theme);
else setTheme("light");

let themeDots = document.getElementsByClassName("theme-dot");

for (let theme = 0; themeDots.length > theme; theme++) {
    themeDots[theme].addEventListener("click", function () {
        let mode = this.dataset.mode;
        setTheme(mode);
    });
}

class Project {
  constructor({
                projectName,
                projectDescription,
                projectImage,
                codeLink,
                //demoLink
              }) {
    this.title = this.createHeadingTag({
      headingType: "h6",
      className: "post-title",
      text: projectName
    });

    this.description = this.createParaTag({
      className: "post-intro",
      text: projectDescription
    });

    //this.demo = this.createAttributeTag({
      //href: demoLink,
      //text: "Live Demo"
    //});

    this.code = this.createAttributeTag({
      href: codeLink,
      text: "Source Code"
    });

    this.projectImage = this.createImageTag({
      className: "thumbnail",
      src: projectImage,
      alt: projectName
    });

    this.sourceCodeDiv = this.createDiv({
      className: "source-code",
      childElements: [this.code]
    });

    this.cardHeaderDiv = this.createDiv({
      className: "post-preview",
      childElements: [this.title, this.description, this.sourceCodeDiv]
    });

    this.cardComponent = this.createDiv({
      className: "post",
      childElements: [this.projectImage, this.cardHeaderDiv]
    });
  }

  createAttributeTag({ href = "", target = "_blank", text }) {
    const tagDocument = document.createElement("a");
    tagDocument.href = href;
    tagDocument.target = target;
    const tagTextElement = document.createTextNode(text);
    tagDocument.appendChild(tagTextElement);
    return tagDocument;
  }

  createParaTag({ className = null, text = "" }) {
    const paraElement = document.createElement("p");
    if (className) paraElement.className = className;

    const paraText = document.createTextNode(text);
    paraElement.appendChild(paraText);
    return paraElement;
  }

  createDiv({ className = null, childElements = [] }) {
    const divElement = document.createElement("div");
    if (className) divElement.className = className;
    childElements.forEach(element => {
      divElement.appendChild(element);
    });
    return divElement;
  }

  createHeadingTag({ headingType = "h1", className = null, text = "" }) {
    const headingTag = document.createElement(headingType);
    if (className) headingTag.className = className;
    const headingText = document.createTextNode(text);
    headingTag.appendChild(headingText);
    return headingTag;
  }

  createImageTag({ className = null, src = "", alt = "" }) {
    const imageTag = document.createElement("img");
    if (className) imageTag.className = className;
    imageTag.src = src;
    imageTag.alt = alt;
    return imageTag;
  }

  createProjectCard() {
    return this.cardComponent;
  }
}

const projects = [
  {
    projectName: "UPI Fraud Detection",
    projectDescription:
      "Built LSTM phishing detector and encrypted XGBoost UPI-fraud model.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/upi%20fraud.webp",
    codeLink: "https://github.com/SrilekhaImmadisetty/UPI-Fraud-Detection.git"
    
  },{
    projectName: "MNIST Digit Detection",
    projectDescription:
      "Built ML/DL digit-recognition model on MNIST.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/MNIST.webp",
    codeLink: "https://colab.research.google.com/drive/1KjB0cjVkYtpTwbxUK25urDG3GjAERcxk?usp=sharing"
    
  },{
    projectName: "EDA Project on Netflix",
    projectDescription:
      "Built an analysis project with insights on content trends and user–content dynamics.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/netflix.webp",
    codeLink: "https://github.com/SrilekhaImmadisetty/EDA-project-on-Netflix-movies-and-TV-shows.git"
    
  },{
    projectName: "Poetry Generator",
    projectDescription:
      "Created a mood-based poetry generator with Node.js/Express.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/poetry.jpg",
    codeLink: "https://github.com/SrilekhaImmadisetty/PoetryGeneratorProject.git"
    
  },
  {
    projectName: "Project Dependency and Risk Prediction",
    projectDescription:
      "Built a web app that predicts risks using a Random Forest model, enabling quick and informed decision-making.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/project%20dependency.webp",
    codeLink: "https://github.com/SrilekhaImmadisetty/FinalYearProject.git"
    
  },
  {
    projectName: "CLI Email Cleaner",
    projectDescription:
      "Developed a command-line tool to filter and safely delete emails by sender or date, supporting multi-account management for efficient inbox cleanup.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/email%20cleaner.webp",
    codeLink: "https://github.com/SrilekhaImmadisetty/CLI-Email-cleaner-.git"
    
  },
  
  {
    projectName: "Portfolio with Theme Changer",
    projectDescription:
      "Designed & Built the Portfolio using HTML CSS and Vanilla JavaScript to show case the Professional Journey.",
    projectImage: "https://raw.githubusercontent.com/SrilekhaImmadisetty/Images/main/portfolio%20img.jpeg",
    codeLink: "https://github.com/SrilekhaImmadisetty/SrilekhaImmadisettyPortfolio.git"
  },
 
];

const createCards = () => {
  projects.map(project => {
      const projectCard = new Project({
        projectName: project.projectName,
        projectDescription: project.projectDescription,
        projectImage: project.projectImage,
        codeLink: project.codeLink,
        demoLink: project.demoLink
      }).createProjectCard();
      document.getElementById("post-wrapper-id").appendChild(projectCard);
    }
  );
};
createCards();