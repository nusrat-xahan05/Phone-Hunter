const loadAllPhonesData = async (status, brandName) => {
    // ----- HIDE THE SPINNER
    document.getElementById('spinner').style.display = 'none'


    // ----- LOAD THE DATA
    const res = await fetch(`https://openapi.programming-hero.com/api/phones?search=${brandName ? brandName : "iphone"}`);
    const data = await res.json();

    let phones = data.data;

    if (phones.length !== 0) {
        document.getElementById('phones-container').classList.remove('hidden');
        document.getElementById('empty-div').classList.add('hidden');
        if (status) {
            displayAllPhones(phones);
            document.getElementById('show-all-btn').classList.add('hidden');
        }
        else {
            displayAllPhones(phones.slice(0, 6));
            document.getElementById('show-all-btn').classList.remove('hidden');
        }
    }
    else {
        document.getElementById('empty-div').classList.remove('hidden');
        document.getElementById('phones-container').classList.add('hidden');
        document.getElementById('show-all-btn').classList.add('hidden');
    }
}



// ---------- DISPLAY PHONE DETAILS FUNCTION
const displayPhoneDetails = async (slug) => {
    const res = await fetch(`https://openapi.programming-hero.com/api/phone/${slug}`);
    const data = await res.json();

    const { mainFeatures, name, others, releaseDate, image } = data.data;
    const modalContainer = document.getElementById("modal-container");

    modalContainer.innerHTML = `
        <dialog id="my_modal_1" class="modal">
            <div class="modal-box max-w-xl">
                <h3 class="text-2xl font-bold mb-4">${name}</h3>
                <img src="${image}" alt="${name}" class="w-40 mx-auto rounded-lg mb-4" />
                <p class="text-sm text-gray-500 text-center mb-4">${releaseDate}</p>

                <div class="space-y-2">
                    <h4 class="text-lg font-semibold">Main Features</h4>

                    <p><span class="font-semibold">Storage:</span> ${mainFeatures.storage}</p>
                    <p><span class="font-semibold">Display Size:</span> ${mainFeatures.displaySize}</p>
                    <p><span class="font-semibold">Chipset:</span> ${mainFeatures.chipSet}</p>
                    <p><span class="font-semibold">Memory:</span> ${mainFeatures.memory}</p>
                    <p><span class="font-semibold">Sensors:</span>${mainFeatures.sensors.join(", ")}</p>
                </div>

                <hr class="my-4">

                <div class="space-y-2">
                    <h4 class="text-lg font-semibold">Others</h4>

                    <p><span class="font-semibold">WLAN:</span> ${others?.WLAN}</p>
                    <p><span class="font-semibold">Bluetooth:</span> ${others?.Bluetooth}</p>
                    <p><span class="font-semibold">GPS:</span> ${others?.GPS}</p>
                    <p><span class="font-semibold">NFC:</span> ${others?.NFC}</p>
                    <p><span class="font-semibold">Radio:</span> ${others?.Radio}</p>
                    <p><span class="font-semibold">USB:</span> ${others?.USB}</p>
                </div>

                <div class="modal-action">
                    <form method="dialog">
                        <button class="btn">Close</button>
                    </form>
                </div>
            </div>
        </dialog>`

    my_modal_1.showModal()
}



// ---------- DISPLAY ALL PHONES FUNCTION
const displayAllPhones = (phones) => {
    const phoneContainer = document.getElementById('phones-container');

    // ---- Clear previous search results
    phoneContainer.innerHTML = "";

    phones.forEach(phone => {
        const { brand, image, slug } = phone;
        const div = document.createElement('div');
        div.innerHTML = `
        <div class="card m-2 bg-base-100 w-96 shadow-xl">
            <figure class="px-10 pt-10">
                <img src=${image}
                    alt=${brand}
                    class="rounded-xl"/>
            </figure>
            <div class="card-body items-center text-center">
                <h2 class="card-title">${brand}</h2>
                <p>${slug}</p>
                <div class="card-actions">
                    <button onclick="displayPhoneDetails('${slug}')" class="btn btn-primary">Show Details</button>
                </div>
            </div>
        </div>`

        phoneContainer.appendChild(div);
    });
}



// ---------- HANDLE SHOW ALL BUTTON
const handleShowAll = () => {
    // ----- GET SEARCH INPUT VALUE
    const searchText = document.getElementById('search-box').value;

    loadAllPhonesData(true, searchText ? searchText : "iphone");
}



// ---------- INPUT SEARCH BOX BUTTON
const handleSearchBox = () => {
    // ----- DISPLAY THE SPINNER
    document.getElementById('spinner').style.display = 'block'

    // ----- GET SEARCH INPUT VALUE
    const searchText = document.getElementById('search-box').value;

    setTimeout(function () {
        loadAllPhonesData(false, searchText)
    }, 3000)
}


loadAllPhonesData(false, "iphone");