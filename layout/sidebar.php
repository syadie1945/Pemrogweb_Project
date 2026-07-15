<?php 
// Ambil parameter page dari URL untuk menandai menu yang sedang aktif
// Jika tidak ada parameter, anggap sedang di 'dashboard'
$page = $_GET['page'] ?? 'dashboard'; 

// Cek apakah halaman saat ini ada di dalam grup "Data Pendaftar"
$isDataPendaftar = ($page == 'input-atlet' || $page == 'daftar-atlet');
?>

<div id="sidebar-overlay"></div>

<div id="sidebar-wrapper" class="shadow">
    <div class="sidebar-heading">
        <div><i class="bi bi-trophy-fill text-warning me-2"></i>Admin Atlet</div>
        <button id="close-sidebar" class="d-md-none"><i class="bi bi-x-lg"></i></button>
    </div>
    
    <div class="list-group list-group-flush mt-3" id="sidebar-menu">
        
        <a href="index.php?page=dashboard" class="list-group-item <?= $page == 'dashboard' ? 'active' : '' ?>">
            <i class="bi bi-grid-1x2-fill"></i> Dashboard
        </a>
        
        <a href="#" class="list-group-item has-submenu <?= $isDataPendaftar ? 'active submenu-open' : '' ?>">
            <i class="bi bi-people-fill"></i> Data Pendaftar
            <i class="bi bi-chevron-down submenu-arrow ms-auto"></i>
        </a>
        
        <div class="submenu-wrapper <?= $isDataPendaftar ? '' : 'd-none' ?>" id="submenu-data-pendaftar">
            <a href="index.php?page=input-atlet" class="list-group-item submenu-item <?= $page == 'input-atlet' ? 'active' : '' ?>">
                <i class="bi bi-person-plus-fill"></i> Input Atlet Baru
            </a>
            <a href="index.php?page=daftar-atlet" class="list-group-item submenu-item <?= $page == 'daftar-atlet' ? 'active' : '' ?>">
                <i class="bi bi-table"></i> Daftar Atlet
            </a>
        </div>

        <a href="index.php?page=seleksi-berkas" class="list-group-item <?= $page == 'seleksi-berkas' ? 'active' : '' ?>">
            <i class="bi bi-clipboard-check-fill"></i> Seleksi Berkas
        </a>
        
        <a href="index.php?page=jadwal-fisik" class="list-group-item <?= $page == 'jadwal-fisik' ? 'active' : '' ?>">
            <i class="bi bi-calendar-event-fill"></i> Jadwal Uji Fisik
        </a>
        
        <a href="index.php?page=pengaturan" class="list-group-item <?= $page == 'pengaturan' ? 'active' : '' ?>">
            <i class="bi bi-gear-fill"></i> Pengaturan
        </a>
        
    </div>
</div>