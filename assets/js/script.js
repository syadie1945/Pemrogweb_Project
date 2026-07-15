document.addEventListener("DOMContentLoaded", function() {
    // --- Bagian 1: Pengaturan Sidebar ---
    const wrapper = document.getElementById("wrapper");
    const toggleBtn = document.getElementById("menu-toggle");
    const toggleIcon = document.getElementById("toggle-icon");
    const overlay = document.getElementById("sidebar-overlay");
    const closeSidebarBtn = document.getElementById("close-sidebar"); 

    let isDesktop = window.innerWidth >= 768;
    let isSidebarOpen = isDesktop; 

    function updateSidebarState() {
        if (isSidebarOpen) {
            wrapper.classList.add("toggled");
            toggleIcon.className = "bi bi-x-lg fs-4";
        } else {
            wrapper.classList.remove("toggled");
            toggleIcon.className = "bi bi-list fs-4";
        }
    }

    updateSidebarState();

    toggleBtn.addEventListener("click", function(e) {
        e.preventDefault();
        isSidebarOpen = !isSidebarOpen;
        updateSidebarState();
    });

    overlay.addEventListener("click", function() {
        if (window.innerWidth < 768) {
            isSidebarOpen = false;
            updateSidebarState();
        }
    });

    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener("click", function(e) {
            e.preventDefault();
            isSidebarOpen = false;
            updateSidebarState();
        });
    }

    window.addEventListener('resize', function() {
        const currentIsDesktop = window.innerWidth >= 768;
        if(currentIsDesktop && !isDesktop) {
            isSidebarOpen = true; 
            updateSidebarState();
            isDesktop = true;
        } else if (!currentIsDesktop && isDesktop) {
            isSidebarOpen = false; 
            updateSidebarState();
            isDesktop = false;
        }
    });

    // --- Bagian 2: Submenu Sidebar (Data Pendaftar) ---
    const submenuToggle = document.querySelector(".has-submenu");
    const submenuWrapper = document.getElementById("submenu-data-pendaftar");
    const btnKeluar = document.getElementById("btn-keluar");

    if (submenuToggle && submenuWrapper) {
        submenuToggle.addEventListener("click", function (e) {
            e.preventDefault(); // cegah halaman "melompat" ke atas karena href="#"
            submenuWrapper.classList.toggle("d-none");
            submenuToggle.classList.toggle("submenu-open");
        });
    }

    // =========================================================================
    // --- Bagian 2b: Navigasi SPA (AJAX) supaya sidebar TIDAK ikut refresh ---
    // Setiap klik menu di sidebar (atau breadcrumb) hanya akan mengambil
    // potongan konten halaman via fetch(), lalu menggantikan isi #main-content.
    // Sidebar, topbar, dan seluruh layout lain tetap utuh / tidak dirender ulang.
    // =========================================================================
    const mainContent = document.getElementById("main-content");
    const pageTitleEl = document.getElementById("page-title");
    const sidebarMenu = document.getElementById("sidebar-menu");

    function updateActiveMenu(page) {
        if (!sidebarMenu) return;
        const isDataPendaftar = page === "input-atlet" || page === "daftar-atlet";

        sidebarMenu.querySelectorAll(".list-group-item").forEach(function (item) {
            item.classList.remove("active");
        });

        const activeLink = sidebarMenu.querySelector('a[href="index.php?page=' + page + '"]');
        if (activeLink) activeLink.classList.add("active");

        const submenuToggleEl = sidebarMenu.querySelector(".has-submenu");
        const submenuWrapperEl = document.getElementById("submenu-data-pendaftar");
        if (submenuToggleEl && submenuWrapperEl) {
            if (isDataPendaftar) {
                submenuToggleEl.classList.add("active", "submenu-open");
                submenuWrapperEl.classList.remove("d-none");
            } else {
                submenuToggleEl.classList.remove("active", "submenu-open");
            }
        }
    }

    function loadRouteScript(scriptUrl) {
        const existing = document.getElementById("route-script");
        if (existing) existing.remove();

        if (scriptUrl) {
            const scriptTag = document.createElement("script");
            scriptTag.src = scriptUrl;
            scriptTag.id = "route-script";
            document.body.appendChild(scriptTag);
        }
    }

    function loadPage(url, pushHistory) {
        if (!mainContent) return;

        mainContent.classList.add("page-loading");

        fetch(url, { headers: { "X-Requested-With": "XMLHttpRequest" } })
            .then(function (response) {
                if (!response.ok) throw new Error("Gagal memuat halaman");
                return response.json();
            })
            .then(function (data) {
                mainContent.innerHTML = data.content;
                mainContent.classList.remove("page-loading");

                if (pageTitleEl) pageTitleEl.textContent = data.title;
                document.title = data.title + " - Admin Atlet";

                updateActiveMenu(data.page);
                loadRouteScript(data.script);

                // Form pendaftaran dimuat ulang tiap kali masuk ke halaman input-atlet,
                // karena elemennya baru saja diganti lewat innerHTML di atas.
                if (data.page === "input-atlet") {
                    loadExternalForm();
                }

                if (pushHistory) {
                    history.pushState({ page: data.page }, "", url);
                }

                if (window.innerWidth < 768) {
                    isSidebarOpen = false;
                    updateSidebarState();
                }

                window.scrollTo({ top: 0, behavior: "smooth" });
            })
            .catch(function (error) {
                mainContent.classList.remove("page-loading");
                console.error(error);
            });
    }

    // Delegasi klik untuk semua link menuju index.php?page=... (sidebar, breadcrumb, 404)
    document.addEventListener("click", function (e) {
        const link = e.target.closest('a[href^="index.php?page="]');
        if (!link) return;

        e.preventDefault();

        const url = link.getAttribute("href");
        const targetPage = new URLSearchParams(url.split("?")[1]).get("page");
        const currentPage = new URLSearchParams(location.search).get("page") || "dashboard";

        // Kalau menu yang sama diklik lagi, cukup tutup sidebar di mobile, tanpa fetch ulang.
        if (targetPage === currentPage) {
            if (window.innerWidth < 768) {
                isSidebarOpen = false;
                updateSidebarState();
            }
            return;
        }

        loadPage(url, true);
    });

    // Dukung tombol back/forward browser
    window.addEventListener("popstate", function () {
        loadPage("index.php" + location.search, false);
    });

    if (btnKeluar) {
        btnKeluar.addEventListener("click", function(e) {
            e.preventDefault();
            if(confirm("Apakah Anda yakin ingin keluar dari halaman Admin?")) {
                alert("Anda telah berhasil logout!");
            }
        });
    }

    // =========================================================================
    // --- Bagian 3: Memuat Form Eksternal & Logika Validasi Pendaftaran ---
    // =========================================================================
    
    function loadExternalForm() {
        fetch('partials/user/form-pendaftaran.php')
            .then(response => {
                if (!response.ok) throw new Error("Gagal memuat form");
                return response.text();
            })
            .then(htmlData => {
                const wadahForm = document.getElementById('wadah-form-input-atlet');
                if (wadahForm) {
                    wadahForm.innerHTML = htmlData;
                    initFormLogic();
                }
            })
            .catch(error => {
                const wadahForm = document.getElementById('wadah-form-input-atlet');
                if (wadahForm) {
                    wadahForm.innerHTML = `<div class="alert alert-danger m-3">Error: Gagal memuat form. Pastikan Anda menjalankan web lewat Local Server.</div>`;
                }
                console.error(error);
            });
    }

    loadExternalForm();

    function initFormLogic() {
        const form = document.getElementById("formPendaftaran");
        if (!form) return; 

        const inputs = form.querySelectorAll("input, select");
        const btnSubmit = document.getElementById("btnSubmit");
        const btnSpinner = document.getElementById("btnSpinner");
        const btnText = document.getElementById("btnText");
        
        const toastEl = document.getElementById("successToast");
        const toastBody = document.getElementById("toastMessage");
        const successToast = toastEl ? new bootstrap.Toast(toastEl) : null;

        inputs.forEach(input => {
            input.addEventListener("keydown", function (e) {
                if (e.key.length === 1) {
                    if (this.id === "nama" && !/^[a-zA-Z\s]$/.test(e.key)) e.preventDefault(); 
                    else if (this.id === "noHp" && !/^[0-9]$/.test(e.key)) e.preventDefault(); 
                    else if ((this.type === "text" || this.type === "email") && /[<>]/.test(e.key)) e.preventDefault(); 
                }
            });

            input.addEventListener("paste", function (e) {
                let pasteData = (e.clipboardData || window.clipboardData).getData("text");
                if (this.id === "nama" && /[^a-zA-Z\s]/.test(pasteData)) e.preventDefault();
                else if (this.id === "noHp" && /[^0-9]/.test(pasteData)) e.preventDefault();
                else if ((this.type === "text" || this.type === "email") && /[<>]/.test(pasteData)) e.preventDefault();
            });
        });

        function checkFormValidity() {
            let allValid = Array.from(inputs).every(input => input.classList.contains("is-valid"));
            btnSubmit.disabled = !allValid;
        }

        function checkValidation(element) {
            let errorFeedback = element.nextElementSibling; 

            if (element.value.trim() === "") {
                element.classList.remove("is-valid");
                element.classList.add("is-invalid"); 
                if (element.id === "email" && errorFeedback) errorFeedback.textContent = "Email tidak boleh kosong.";
            } 
            else if (element.id === "email" && !element.value.endsWith("@gmail.com")) {
                element.classList.remove("is-valid");
                element.classList.add("is-invalid");
                if (errorFeedback) errorFeedback.textContent = "Email tidak valid (harus @gmail.com).";
            } 
            else {
                element.classList.remove("is-invalid");
                element.classList.add("is-valid"); 
            }
            checkFormValidity();
        }

        let skipNextFocus = false;

        inputs.forEach(input => {
            input.addEventListener("input", function () { checkValidation(this); });
            input.addEventListener("change", function () { checkValidation(this); });
            input.addEventListener("focus", function () {
                if (skipNextFocus) { skipNextFocus = false; return; }
                checkValidation(this);
            });
            input.addEventListener("blur", function () { checkValidation(this); });
        });

        form.addEventListener("submit", function (e) {
            e.preventDefault(); 
            if (btnSubmit.disabled) return;

            btnSubmit.disabled = true; 
            btnSpinner.classList.remove("d-none"); 
            btnText.textContent = "Menyimpan Data..."; 

            setTimeout(() => {
                btnSpinner.classList.add("d-none"); 
                btnText.textContent = "Simpan Data Pendaftar"; 

                // Set pesan toast untuk tambah data
                if (toastBody) toastBody.textContent = "Data atlet berhasil disimpan.";
                if (successToast) successToast.show();

                form.reset();
                inputs.forEach(input => {
                    input.classList.remove("is-valid");
                    input.classList.remove("is-invalid");
                });
                checkFormValidity();

                const fieldNama = document.getElementById("nama");
                if (fieldNama) {
                    skipNextFocus = true;
                    fieldNama.focus();
                }

            }, 2000);
        });
    }

    // ================================================================
    // Bagian 4: Modal Edit & Hapus
    // ================================================================

    let currentEditRow = null;
    let currentDeleteRow = null;

    const toastEl = document.getElementById("successToast");
    const toastBody = document.getElementById("toastMessage");
    const successToast = toastEl ? new bootstrap.Toast(toastEl) : null;

    function showToast(message) {
        if (toastBody) toastBody.textContent = message;
        if (successToast) successToast.show();
    }

    // --- Edit ---
    document.addEventListener('click', function(e) {
        const editBtn = e.target.closest('.btn-outline-primary');
        if (!editBtn) return;
        const row = editBtn.closest('tr');
        if (!row) return;

        const cells = row.querySelectorAll('td');
        const nama = cells[1]?.textContent.trim() || '';
        const tglLahir = cells[2]?.textContent.trim() || '';
        const jenisKelamin = cells[3]?.textContent.trim() || '';
        const cabang = cells[4]?.textContent.trim() || '';

        document.getElementById('editNama').value = nama;

        let formattedDate = '';
        if (tglLahir) {
            const parts = tglLahir.split(' ');
            if (parts.length === 3) {
                const bulanMap = {
                    'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'Mei': '05', 'Jun': '06',
                    'Jul': '07', 'Agu': '08', 'Sep': '09', 'Okt': '10', 'Nov': '11', 'Des': '12'
                };
                const day = parts[0].padStart(2, '0');
                const month = bulanMap[parts[1]] || '01';
                const year = parts[2];
                formattedDate = `${year}-${month}-${day}`;
            }
        }
        document.getElementById('editTanggalLahir').value = formattedDate;
        document.getElementById('editJenisKelamin').value = jenisKelamin;
        document.getElementById('editCabangOlahraga').value = cabang;

        currentEditRow = row;

        const editModal = new bootstrap.Modal(document.getElementById('editAtletModal'));
        editModal.show();
    });

    document.getElementById('btnSimpanEdit').addEventListener('click', function() {
        if (!currentEditRow) return;

        const cells = currentEditRow.querySelectorAll('td');
        const nama = document.getElementById('editNama').value.trim();
        const tglLahir = document.getElementById('editTanggalLahir').value;
        const jenisKelamin = document.getElementById('editJenisKelamin').value;
        const cabang = document.getElementById('editCabangOlahraga').value;

        if (!nama) {
            alert('Nama tidak boleh kosong.');
            return;
        }

        if (cells[1]) cells[1].textContent = nama;

        if (cells[2] && tglLahir) {
            const dateObj = new Date(tglLahir + 'T00:00:00');
            if (!isNaN(dateObj)) {
                const bulanMap = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
                const day = String(dateObj.getDate()).padStart(2, '0');
                const month = bulanMap[dateObj.getMonth()];
                const year = dateObj.getFullYear();
                cells[2].textContent = `${day} ${month} ${year}`;
            } else {
                cells[2].textContent = tglLahir;
            }
        }

        if (cells[3]) cells[3].textContent = jenisKelamin;
        if (cells[4]) cells[4].textContent = cabang;

        showToast("Data atlet berhasil diperbarui.");

        const editModal = bootstrap.Modal.getInstance(document.getElementById('editAtletModal'));
        if (editModal) editModal.hide();
        currentEditRow = null;
    });

    // --- Hapus ---
    document.addEventListener('click', function(e) {
        const deleteBtn = e.target.closest('.btn-outline-danger');
        if (!deleteBtn) return;
        const row = deleteBtn.closest('tr');
        if (!row) return;

        const cells = row.querySelectorAll('td');
        const nama = cells[1]?.textContent.trim() || '';

        document.getElementById('hapusNamaAtlet').textContent = nama;
        currentDeleteRow = row;

        const deleteModal = new bootstrap.Modal(document.getElementById('hapusAtletModal'));
        deleteModal.show();
    });

    document.getElementById('btnKonfirmasiHapus').addEventListener('click', function() {
        if (!currentDeleteRow) return;

        currentDeleteRow.remove();

        showToast("Atlet berhasil dihapus.");

        const deleteModal = bootstrap.Modal.getInstance(document.getElementById('hapusAtletModal'));
        if (deleteModal) deleteModal.hide();
        currentDeleteRow = null;
    });
});