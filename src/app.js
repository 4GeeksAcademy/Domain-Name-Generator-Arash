let pronouns = ["the", "our", "my"];
let adjectives = ["amazing", "funny", "cool"];
let nouns = ["developer", "dog", "pizza", "us", "code"];
let extensions = [".com", ".es", ".net", ".io", ".us"];

let domainList = document.getElementById("domainList");

function generateDomains() {
  for (let p of pronouns) {
    for (let a of adjectives) {
      for (let n of nouns) {
        for (let ext of extensions) {
          let domain = "";


          if (n.endsWith(ext.slice(1))) {
            domain = p + a + n.slice(0, -ext.length + 1) + ext;
            domainList.innerHTML += `<li class="list-group-item bg-warning fw-bold"> ${domain} </li>`;
          } else {
            domain = p + a + n + ext;
            domainList.innerHTML += `<li class="list-group-item"> ${domain} </li>`;
          }
        }
      }
    }
  }
}

generateDomains();
console.log("Domains generated automatically");