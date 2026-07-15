<div class="card shadow-sm border-0 rounded-3 mb-4">
    <div class="card-header bg-primary text-white py-3">
        <h5 class="mb-0 fw-bold">Input Atlet Baru</h5>
    </div>
    <div class="card-body p-4">
        <form id="formPendaftaran" novalidate>
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label for="nama" class="form-label fw-semibold">Nama Lengkap <span class="text-danger">*</span></label>
                    <input type="text" class="form-control" id="nama" placeholder="Muhamad Irsyad" required>
                    <div class="invalid-feedback">Nama tidak boleh kosong.</div>
                </div>

                <div class="col-md-6 mb-3">
                    <label for="tanggalLahir" class="form-label fw-semibold">Tanggal Lahir <span class="text-danger">*</span></label>
                    <input type="date" class="form-control" id="tanggalLahir" required>
                    <div class="invalid-feedback">Tanggal lahir tidak boleh kosong.</div>
                </div>

                <div class="col-md-6 mb-3">
                    <label for="jenisKelamin" class="form-label fw-semibold">Jenis Kelamin <span class="text-danger">*</span></label>
                    <select class="form-select" id="jenisKelamin" required>
                        <option value="" selected disabled>Pilih Jenis Kelamin...</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                    </select>
                    <div class="invalid-feedback">Jenis kelamin tidak boleh kosong.</div>
                </div>

                <div class="col-md-6 mb-3">
                    <label for="noHp" class="form-label fw-semibold">Nomor Handphone <span class="text-danger">*</span></label>
                    <input type="tel" class="form-control" id="noHp" placeholder="08123456789" required>
                    <div class="invalid-feedback">Nomor HP tidak boleh kosong.</div>
                </div>

                <div class="col-md-6 mb-3">
                    <label for="email" class="form-label fw-semibold">Email <span class="text-danger">*</span></label>
                    <input type="email" class="form-control" id="email" placeholder="syadirsyadi@gmail.com" required>
                    <div class="invalid-feedback">Email tidak boleh kosong.</div>
                </div>

                <div class="col-md-6 mb-4">
                    <label for="cabangOlahraga" class="form-label fw-semibold">Cabang Olahraga <span class="text-danger">*</span></label>
                    <select class="form-select" id="cabangOlahraga" required>
                        <option value="" selected disabled>Pilih Cabang Olahraga...</option>
                        <option value="Sepak Bola">Sepak Bola</option>
                        <option value="Bulu Tangkis">Bulu Tangkis</option>
                        <option value="Bola Basket">Bola Basket</option>
                        <option value="Bola Voli">Bola Voli</option>
                        <option value="Renang">Renang</option>
                        <option value="Atletik">Atletik</option>
                    </select>
                    <div class="invalid-feedback">Cabang olahraga tidak boleh kosong.</div>
                </div>
            </div>

            <div class="d-flex justify-content-end">
                <button type="submit" class="btn btn-primary px-4" id="btnSubmit" disabled>
                    <span class="spinner-border spinner-border-sm d-none" id="btnSpinner" role="status" aria-hidden="true"></span>
                    <span id="btnText">Simpan Data Pendaftar</span>
                </button>
            </div>
        </form>
    </div>
</div>