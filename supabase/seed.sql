-- Sample announcements
INSERT INTO announcements (message, division, created_by)
VALUES
  ('Sales FMCG — SOP Canvassing telah diperbarui', 'sales_fmcg', NULL),
  ('KPI Dictionary v2 sudah live — silakan cek halaman KPI Dictionary', NULL, NULL);

-- Sample KPI definitions
INSERT INTO kpi_definitions (name, abbreviation, definition, formula, target, frequency, division)
VALUES
  ('Sales Revenue Achievement', 'SRA', 'Realisasi revenue vs target bulan berjalan', 'Realisasi / Target × 100%', '≥ 100%', 'Monthly', 'sales_fmcg'),
  ('Active Outlet', 'AO', 'Jumlah outlet yang melakukan min. 1 transaksi dalam 30 hari terakhir', 'COUNT(outlet bertransaksi)', 'Sesuai target', 'Monthly', 'sales_fmcg'),
  ('New Outlet Opening', 'NOO', 'Jumlah outlet baru yang berhasil didaftarkan & melakukan order perdana', 'COUNT(NOO per bulan)', 'Sesuai target', 'Monthly', 'sales_fmcg'),
  ('Gross Margin %', 'GM%', 'Persentase margin kotor dari total penjualan', '(Revenue - COGS) / Revenue × 100%', '≥ 15%', 'Monthly', 'sales_fmcg'),
  ('Visit Coverage', 'VC', 'Persentase outlet dalam route plan yang berhasil dikunjungi', 'Outlet dikunjungi / Total route plan × 100%', '≥ 90%', 'Weekly', 'sales_fmcg');
