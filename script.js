// ======= تنظیم Supabase =======
const SUPABASE_URL = "https://lxrulxrpqjrnaqaznvzg.supabase.co";  // URL پروژه شما
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4cnVseHJwcWpybmFxYXpudnpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMDcyNzAsImV4cCI6MjA3OTU4MzI3MH0.NdXqk5ONLnbRg0oHAkls7COW9LTW4vplGv4tCjLPI88";
const BUCKET_NAME = "user-uploads";           // نام bucket شما

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ======= المان‌ها =======
const uploadBtn = document.getElementById("upload-btn");
const fileInput = document.getElementById("file-input");
const itemList = document.getElementById("item-list");
const contentDisplay = document.getElementById("content-display");

let items = []; // آرایه برای نگهداری فایل‌ها و لینک‌ها

// ======= دکمه آپلود =======
uploadBtn.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if(!file) return;

    const fileName = ${Date.now()}_${file.name};
    
    // آپلود به Supabase
    const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(fileName, file);

    if(error){
        alert("آپلود موفق نبود: " + error.message);
        return;
    }

    // گرفتن لینک عمومی فایل
    const { publicURL, error: urlError } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(fileName);

    if(urlError){
        alert("خطا در دریافت لینک: " + urlError.message);
        return;
    }

    // اضافه کردن فایل به لیست آیتم‌ها
    const type = file.type.startsWith("image/") ? "image" : "video";
    const newItem = { name: file.name, type, src: publicURL };
    items.push(newItem);
    renderList();
});

// ======= رندر لیست آیتم‌ها =======
function renderList(){
    itemList.innerHTML = "";
    items.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = <h3>${item.name}</h3>;
        li.innerHTML += <p>نوع: ${item.type}</p>;
        li.addEventListener("click", () => {
            displayContent(item);
        });
        itemList.appendChild(li);
    });
}

// ======= نمایش محتوا =======
function displayContent(item){
    contentDisplay.innerHTML = "";
    if(item.type === "image"){
        const img = document.createElement("img");
        img.src = item.src;
        contentDisplay.appendChild(img);
    } else {
        const video = document.createElement("video");
        video.src = item.src;
        video.controls = true;
        video.autoplay = true;
        contentDisplay.appendChild(video);
    }
}