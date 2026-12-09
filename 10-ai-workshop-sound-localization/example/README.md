# Pig Cough Example Clips / 豬咳嗽範例音檔

These four 5-second WAV clips (`16 kHz`, `16-bit PCM`, `mono`) are short excerpts from the **aSwine Audio Dataset** (`TosseEspirro` — coughing/sneezing intervals recorded in a pig barn with no overlapping human-activity or stress annotations). They are provided for non-commercial classroom testing with the phone "coughing pig" simulator in Unit 10.

這 4 段 5 秒 WAV 音檔（`16 kHz`、`16-bit PCM`、單聲道）節錄自 **aSwine Audio Dataset** 中僅標註 `TosseEspirro`（咳嗽／打噴嚏）、且沒有人類活動或打鬥干擾的夜間豬舍片段，供單元 10 課堂手機模擬「咳嗽的豬」非商業教學測試使用。

## Clips & Changes Made / 音檔清單與剪輯處理說明

| File | Source File in `andremsouza/aswine` | Original Window | Processing Applied |
| :--- | :--- | :---: | :--- |
| [`pig_cough_01.wav`](pig_cough_01.wav) | `audio/ALA_E_2_2020-09-30_00-51-50_372.wav` | `95.0–100.0 s` | 5.0 s excerpt only (no gain change; peak `-2.11 dBFS`) |
| [`pig_cough_02.wav`](pig_cough_02.wav) | `audio/ALA_E_2_2020-09-30_01-21-52_571.wav` | `130.0–135.0 s` | 5.0 s excerpt only (no gain change; peak `-3.98 dBFS`) |
| [`pig_cough_03.wav`](pig_cough_03.wav) | `audio/ALA_E_2_2020-09-30_00-57-50_867.wav` | `70.0–75.0 s` | 5.0 s excerpt + uniform `+9.94 dB` peak normalization to `-3.00 dBFS` |
| [`pig_cough_04.wav`](pig_cough_04.wav) | `audio/ALA_E_2_2020-09-30_00-45-49_855.wav` | `281.0–286.0 s` | 5.0 s excerpt + uniform `+12.11 dB` peak normalization to `-3.00 dBFS` |

## Source, Citation & License / 來源、引用與授權

- **Dataset Repository**: [andremsouza/aswine](https://github.com/andremsouza/aswine) (Faculty of Veterinary Medicine and Zootechnics, University of São Paulo — FMVZ/USP)
- **Paper**: Souza, A. M., Kobayashi, L. L., Tassoni, L. A., Garbossa, C. A. P., Ventura, R. V., & Machado de Sousa, E. P. (2025). Deep learning solutions for audio event detection in a swine barn using environmental audio and weak labels. *Applied Intelligence*, 55(7). <https://doi.org/10.1007/s10489-025-06555-6>
- **License**: [Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/) — free for non-commercial educational and research use with attribution and indication of changes.
