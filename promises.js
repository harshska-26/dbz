const imgscont = document.getElementById("image-container");
const planetscont = document.getElementById("planet-container");

let imgsarr = [];
let Planets = [];

console.log("first line");

//fetching the characters
const getDBcharacters = async () => {
  const [CharRes, PlanetsRes] = await Promise.all([
    fetch("https://dragonball-api.com/api/characters"),
    fetch("https://dragonball-api.com/api/planets"),
  ])
  const CharJson = await CharRes.json();
  const PlanetsJson = await PlanetsRes.json();
  return [CharJson, PlanetsJson];
};

getDBimages = async () => {
  let dbimagesdata = await getDBcharacters();
  console.log("Harshith",dbimagesdata)
  let arr = dbimagesdata[0].items;
  let planetsarr = dbimagesdata[1].items;
  let imgsarr = arr.map((eachItem) => {
    const imgcont = document.createElement("div");
    const imgele = document.createElement("img");
    const ChDet = document.createElement("div");

    imgele.src = eachItem.image;
    imgele.alt = eachItem.id;

    if (eachItem.name === "Gohan") {
      imgele.id = "gohan-img";
    }

    if (eachItem.name === "Bulma") {
      imgele.id = "bulma-img";
    }

    if (eachItem.name === "Dodoria") {
      imgele.id = "dodoria-img";
    }

    ChDet.innerHTML = `<h3>${eachItem.name}</h3>
            <p><strong>Race:</strong><br><br> ${eachItem.race} - ${eachItem.gender}</p>
            <p><strong>Affiliation:</strong><br><br> ${eachItem.affiliation}</p>
            <p><strong>Ki:</strong><br><br> ${eachItem.ki}</p>
            <p><strong>Max Ki:</strong><br><br> ${eachItem.maxKi}</p>`;

    imgele.classList.add("imgs");
    imgcont.classList.add("img-cont");
    ChDet.classList.add("Char-det");

    imgscont.appendChild(imgcont);
    imgcont.appendChild(imgele);
    imgcont.appendChild(ChDet);

    return eachItem.image;
  });
  Planets = planetsarr.map((each) => {
    const planetcont = document.createElement("div");
    const planetimg = document.createElement("img");
    const Pldet = document.createElement("div");

    planetimg.src = each.image;
    planetimg.alt = each.image;

    Pldet.innerHTML = `<h3>${each.name}<h3>
        <p><strong>Isdestroyed:</strong><br>${each.isDestroyed}</p>`;

    planetimg.classList.add("planetimgs");
    Pldet.classList.add("Pl-det");
    planetcont.classList.add("pl-cont");

    planetscont.appendChild(planetcont);
    planetcont.appendChild(planetimg);
    planetcont.appendChild(Pldet);

    return each.image;
  });
  console.log(imgsarr);
  console.log(Planets);
  
};

getDBimages();

console.log("second line");