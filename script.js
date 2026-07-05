const charities = [
  { name: "UNICEF", country: "Global", url: "https://www.unicef.org/appeals" },
  { name: "World Food Programme", country: "Italy", url: "https://www.wfp.org/donate" },
  { name: "Save the Children", country: "United States", url: "https://www.savethechildren.org/us/ways-to-help/donate" },
  { name: "Doctors Without Borders", country: "France", url: "https://www.doctorswithoutborders.org/donate" },
  { name: "Habitat for Humanity", country: "United States", url: "https://www.habitat.org/donate" },
  { name: "British Red Cross", country: "United Kingdom", url: "https://www.redcross.org.uk/donate" },
  { name: "Oxfam", country: "United Kingdom", url: "https://www.oxfam.org/en/donate" },
  { name: "Action Against Hunger", country: "France", url: "https://www.actionagainsthunger.org/uk/donate" },
  { name: "Mercy Corps", country: "United States", url: "https://www.mercycorps.org/donate" },
  { name: "CARE", country: "United States", url: "https://www.care.org/donate" },
  { name: "Plan International", country: "United Kingdom", url: "https://plan-international.org/donate" },
  { name: "SOS Children's Villages", country: "Germany", url: "https://www.sos-childrensvillages.org/donate" },
  { name: "The Salvation Army", country: "United States", url: "https://www.salvationarmyusa.org/usn/donate/" },
  { name: "Amnesty International", country: "International", url: "https://www.amnesty.org/en/donate/" },
  { name: "WaterAid", country: "United Kingdom", url: "https://www.wateraid.org/uk/donate" },
  { name: "World Vision", country: "United States", url: "https://www.worldvision.org/donate" },
  { name: "The Nature Conservancy", country: "United States", url: "https://www.nature.org/en-us/get-involved/how-to-help/" }
];

const charitySelect = document.getElementById("charitySelect");
const randomPickBtn = document.getElementById("randomPick");
const form = document.getElementById("donation-form");
const amountInput = document.getElementById("amount");
const nameInput = document.getElementById("name");
const anonymousInput = document.getElementById("anonymous");
const feed = document.getElementById("donationFeed");
const status = document.getElementById("activityStatus");

function populateCharitySelect() {
  charitySelect.innerHTML = charities
    .map((charity) => `<option value="${charity.name}">${charity.name} · ${charity.country}</option>`)
    .join("");
}

function pickRandomCharity() {
  const idx = Math.floor(Math.random() * charities.length);
  const chosen = charities[idx];
  charitySelect.value = chosen.name;
  status.textContent = `Selected: ${chosen.name} · ${chosen.country}`;
  charitySelect.focus();
}

function getDonations() {
  return JSON.parse(localStorage.getItem("charity-donations") || "[]");
}

function saveDonations(donations) {
  localStorage.setItem("charity-donations", JSON.stringify(donations));
}

function renderDonations() {
  const donations = getDonations().slice(0, 8);

  if (!donations.length) {
    feed.innerHTML = "<li>No donations recorded yet.</li>";
    status.textContent = "Waiting for new donations";
    return;
  }

  feed.innerHTML = donations
    .map((donation) => {
      const donorLabel = donation.anonymous ? "Anonymous donor" : donation.donorName;
      return `
        <li>
          <strong>$${donation.amount}</strong> to ${donation.charity} · ${donorLabel}
          <div>${donation.timestamp}</div>
        </li>
      `;
    })
    .join("");

  const latest = donations[0];
  status.textContent = `${latest.charity} received a donation of $${latest.amount}`;
}

function handleDonation(event) {
  event.preventDefault();

  const charity = charities.find((item) => item.name === charitySelect.value);
  const amount = Number(amountInput.value);
  const donorName = nameInput.value.trim();
  const anonymous = anonymousInput.checked;
  const displayName = anonymous ? "Anonymous donor" : donorName || "Guest donor";

  if (!charity || !amount) {
    return;
  }

  const donation = {
    charity: charity.name,
    amount,
    donorName: displayName,
    anonymous,
    timestamp: new Date().toLocaleString(),
    url: charity.url
  };

  const donations = [donation, ...getDonations()].slice(0, 12);
  saveDonations(donations);
  renderDonations();

  window.open(charity.url, "_blank", "noopener,noreferrer");
  nameInput.value = "";
  amountInput.value = "25";
  anonymousInput.checked = false;

  if (typeof window !== "undefined") {
    window.alert(`Thanks, ${displayName}! Your donation is being sent to ${charity.name}.`);
  }
}

populateCharitySelect();
renderDonations();
form.addEventListener("submit", handleDonation);
if (randomPickBtn) {
  randomPickBtn.addEventListener("click", pickRandomCharity);
}
