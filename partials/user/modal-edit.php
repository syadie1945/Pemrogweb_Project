<div class="modal fade" id="editAtletModal" tabindex="-1" aria-labelledby="editAtletModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="editAtletModalLabel">Edit Data Atlet</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="formEditAtlet" novalidate>
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label for="editNama" class="form-label fw-semibold">Nama Lengkap <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" id="editNama" required>
                                <div class="invalid-feedback">Nama tidak boleh kosong.</div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="editTanggalLahir" class="form-label fw-semibold">Tanggal Lahir <span class="text-danger">*</span></label>
                                <input type="date" class="form-control" id="editTanggalLahir" required>
                                <div class="invalid-feedback">Tanggal lahir tidak boleh kosong.</div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="editJenisKelamin" class="form-label fw-semibold">Jenis Kelamin <span class="text-danger">*</span></label>
                                <select class="form-select" id="editJenisKelamin" required>
                                    <option value="Laki-laki">Laki-laki</option>
                                    <option value="Perempuan">Perempuan</option>
                                </select>
                                <div class="invalid-feedback">Jenis kelamin tidak boleh kosong.</div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="editCabangOlahraga" class="form-label fw-semibold">Cabang Olahraga <span class="text-danger">*</span></label>
                                <select class="form-select" id="editCabangOlahraga" required>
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
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                    <button type="button" class="btn btn-primary" id="btnSimpanEdit">Simpan Perubahan</button>
                </div>
            </div>
        </div>
    </div>