<?php
// Judul topbar mengikuti halaman aktif, diambil dari config bersama
$page = $_GET['page'] ?? 'dashboard';
$page_titles = require __DIR__ . '/page-titles.php';
$topbar_title = $page_titles[$page] ?? 'Halaman Tidak Ditemukan';
?>

<nav class="navbar navbar-expand-lg navbar-light bg-white py-3 px-3 px-md-4 shadow-sm">
                <div class="d-flex align-items-center w-100">
                    <button class="btn btn-primary" id="menu-toggle">
                        <i id="toggle-icon" class="bi bi-list fs-4"></i>
                    </button>
                    <h5 id="page-title" class="m-0 ms-3 fw-bold text-secondary text-truncate"><?= htmlspecialchars($topbar_title) ?></h5>
                    
                    <div class="ms-auto d-flex align-items-center">
                        <span class="d-none d-md-block fw-semibold text-secondary me-3">Halo, Admin</span>
                        <div class="dropdown">
                            <a href="#" class="d-block link-dark text-decoration-none dropdown-toggle" id="dropdownUser" data-bs-toggle="dropdown" aria-expanded="false">
                                <img src="https://ui-avatars.com/api/?name=Admin+Panel&background=0d6efd&color=fff" alt="Profile" class="rounded-circle" width="40" height="40">
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2" aria-labelledby="dropdownUser">
                                <li><a class="dropdown-item" href="#"><i class="bi bi-person me-2"></i>Profil Saya</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item text-danger fw-semibold" href="#" id="btn-keluar"><i class="bi bi-box-arrow-right me-2"></i>Keluar</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>