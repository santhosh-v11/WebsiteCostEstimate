
const billEl = document.querySelector("ul.list");
const msgEl = document.getElementById("msg");

function updateWebsiteTypeBill(name,value){
    let li = document.getElementById("websiteType");
    if(!li){
        li = document.createElement("li");
        li.id = "websiteType";
        li.classList = "flex justify-between";
        billEl.appendChild(li);
    }
    li.innerHTML = `<span>${name}</span><span>₹${value}</span>`
    msgEl.classList.add("hidden");
    updateTotal()
}
document.querySelectorAll('input[name="website-type"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    updateWebsiteTypeBill(e.target.dataset.name, e.target.value);
  });
});

//Design Complexity page2 first
function updateDesignBill(name, value) {
  let li = document.getElementById("bill-design");

  if (!li) {
    li = document.createElement("li");
    li.id = "bill-design";
    li.className = "flex justify-between";
    billEl.appendChild(li);
  }

  li.innerHTML = `<span>${name}</span><span>₹${value}</span>`;
  updateTotal()
}

const designEl = document.getElementById("design");
designEl.addEventListener("change", (e) => {
  const option = e.target.selectedOptions[0];
  updateDesignBill(option.dataset.name, option.value);
});
//pages
let maxpage = 0;
let pagetotal;
function updatepages(name,value){
    let li = document.getElementById("numpages");

    if(!li){
        li = document.createElement("li");
        li.id = "numpages";
        li.className = "flex justify-between";
        billEl.appendChild(li);
    }

    li.innerHTML = `<span>${name}</span> <span>₹${value}</span>`
    updateTotal()
}

document.querySelectorAll('input[name="Pages"]').forEach((radio)=>{
    radio.addEventListener("change",(e)=>{
        updatepages(e.target.name,e.target.value)
        // console.log(e.target.dataset.num);
        maxpage = e.target.dataset.num;
        msgEl.classList.add("hidden");
        
        console.log(maxpage);
        
    })
})
//host,domain
const hostingEl = document.querySelectorAll(".checkbox");
console.log(hostingEl);

hostingEl.forEach((el)=>{
    el.addEventListener("change",(e)=>{

        console.log(e.target.value);
        console.log(e.target.name);
        console.log(e.target.checked);
        
        if (e.target.checked) {
            billEl.innerHTML+=`<li id="${e.target.value}" class="flex justify-between"><span>${e.target.name}</span><span>₹${e.target.value}`
        }
        else{
          const chk = document.getElementById(e.target.value);
          chk ? chk.remove() : console.log("da");
          console.log(chk);
        }
        
    })
});

//pagename and functions

const Pagesnames = ["Home", "About Us", "Testimonial", "Contact Us", "Services", "Projects","Careers", "Products", "Product Details", "Enquiry", "Gallery","Blog", "Get a Quote", "Awards","FAQ","Awards", "Refund Policy", "Cancellation Policy" , "site map", "Visoin page" , "Inentory"]

const pagesEl = document.getElementById("Pages");
pagesEl.innerHTML = Pagesnames.map(page =>`<label  class="cursor-pointer"><input type="checkbox" name="pagenames" value="${page}"  class="peer pagechips sr-only">
          <span class="chip">${page}</span>
        </label>`).join("");
        // console.log(Pagesnames.map(page =>`<label  class="cursor-pointer">
        //   <input type="checkbox" name="pagenames" value="${page}"  class="peer sr-only">
        //   <span class="chip">${page}</span>
        // </label>`));

        const pagenamein = document.querySelectorAll(".pagechips");
console.log(pagenamein);
let pagelist = [];

pagenamein.forEach((el) => {
  el.addEventListener("change", () => {
    const pagelist = [...document.querySelectorAll(".pagechips:checked")].map(
      (x) => x.value
    );
    // console.log(pagelist);
    if (pagelist.length > maxpage) {
      pagetotal=pagelist.length*1000;
      updatepages("Pages",pagetotal)
      
      // console.log(pagetotal);
      // console.log(maxpage);
      
      // console.log("Crossed page limint so x1000 per page");
      
    }
  });
});
//services sections
const serviceEl = document.querySelectorAll('input[name="service"]');
// console.log(serviceEl);
    
serviceEl.forEach((el)=>{
  el.addEventListener("change",(e)=>{

    const name = e.target.dataset.name;
    const price = e.target.value;
    const id = `service-${name.replace(/\s+/g, "-")}`;

    if (e.target.checked) {
      // Create new list item
      let li = document.createElement("li");
      li.id = id;
      li.className = "flex justify-between";
      li.innerHTML = ` <span>${name}</span> <span>₹${price}</span> `;
      billEl.appendChild(li);
      updateTotal()
    } else {
      // Remove only that service
      const li = document.getElementById(id);
      if (li) li.remove();
      updateTotal()
    }
  console.log(e.target.dataset.name);
  console.log(e.target.value);
})
})

//Functionality section
const funEl = document.querySelectorAll('input[name="fun"]');
funEl.forEach((el) => {
  el.addEventListener("change", (e) => {

    const name = e.target.dataset.name;
    const price = e.target.value;
    const id = `fun-${name.replace(/\s+/g, "-")}`;

    if (e.target.checked) {
      if (!document.getElementById(id)) {
        let li = document.createElement("li");
        li.id = id;
        li.className = "flex justify-between";
        li.innerHTML = ` <span>${name}</span> <span>₹${price}</span>`;
        billEl.appendChild(li);
        updateTotal()
      }

    } else {
      // Remove that fun
      const li = document.getElementById(id);
      if (li) li.remove();
      updateTotal()
    }
  });
});

const totalEl = document.getElementById("total");
const billTotalEl = document.getElementById("billTotal");

function updateTotal() {
  let total = 0;
  const items = billEl.querySelectorAll("li");

  items.forEach((li) => {
    const priceText = li.querySelector("span:last-child")?.textContent;

    if (priceText) {
      const price = parseInt(priceText.replace("₹", ""));
      if (!isNaN(price)) {
        total += price;
      }
    }
  });

  totalEl.textContent = total;
  msgEl.classList.add("hidden");
  // Show / Hide message
  if (total === 0) {
    msgEl.classList.remove("hidden");
      billTotalEl.classList.add("hidden");
  } else {
    msgEl.classList.add("hidden");
    billTotalEl.classList.remove("hidden");
  }
}

//step form

const stepspageEl = document.querySelectorAll(".step");
const nextbtnEl = document.getElementById("next");
const backbtnEl = document.getElementById("back");
let step = 1;
// console.log(stepspageEl);

function showStep(stepNo) {
  stepspageEl.forEach(step => step.classList.add("hidden"));
    const currentStep = document.querySelector(`.step[data-step="${stepNo}"]`);
  currentStep.classList.remove("hidden");

  currentStep.scrollIntoView({ behavior: "smooth", block: "start" });
  if (step===1) {
    // console.log("ok");
    backbtnEl.classList.add("hidden")}
  else{
    backbtnEl.classList.remove("hidden")
  }
  if (stepNo === stepspageEl.length) nextbtnEl.textContent = "Finish";
  else nextbtnEl.textContent = "Next";


}
backbtnEl.addEventListener("click", () => {
  if (step > 1) {
    step--;
    showStep(step);
  }
});


nextbtnEl.addEventListener("click", () => {
  if (step < stepspageEl.length) {
    step++;
    showStep(step);
  } else {
    finishOrder();
  }
});
showStep(step);
function finishOrder() {

  if (totalEl.textContent === "0") {
    alert("Please select at least one service.");
    return;
  }

  const formSection = document.getElementById("formSection");
  const billSection = document.getElementById("billSection");

  // Hide form
  formSection.classList.add("hidden");

  document.querySelector("main").classList.remove("grid-cols-5");

}