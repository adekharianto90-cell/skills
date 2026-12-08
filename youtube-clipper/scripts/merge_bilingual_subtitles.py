#!/usr/bin/env python3
"""
合并英文字幕 dan subtitle Bahasa Indonesia jadi file SRT dua bahasa.
Adaptasi Indonesia 6 Des 2026: pasangan bahasa Inggris-Indonesia,
bukan Inggris-Cina.
"""

import sys
import re

def parse_srt_file(file_path):
    """解析 SRT 文件"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 分割字幕块
    blocks = content.strip().split('\n\n')
    subtitles = []

    for block in blocks:
        lines = block.strip().split('\n')
        if len(lines) >= 3:
            index = lines[0]
            time = lines[1]
            text = '\n'.join(lines[2:])
            subtitles.append({
                'index': index,
                'time': time,
                'text': text
            })

    return subtitles

def merge_bilingual_subtitles(english_file, indonesian_file, output_file, indonesian_first=True):
    """合并英文字幕 dan subtitle Bahasa Indonesia (Indonesia di atas, Inggris di bawah)"""
    print(f"📝 合并双语字幕...")
    print(f"   Subtitle Indonesia: {indonesian_file}")
    print(f"   Subtitle Inggris: {english_file}")

    # 解析两个字幕文件
    english_subs = parse_srt_file(english_file)
    indonesian_subs = parse_srt_file(indonesian_file)

    if len(english_subs) != len(indonesian_subs):
        print(f"⚠️  Peringatan: subtitle Inggris ({len(english_subs)} baris) dan Indonesia ({len(indonesian_subs)} baris) jumlahnya tidak cocok")

    # 合并字幕
    bilingual_subs = []
    for i in range(min(len(english_subs), len(indonesian_subs))):
        if indonesian_first:
            text = f"{indonesian_subs[i]['text']}\n{english_subs[i]['text']}"
        else:
            text = f"{english_subs[i]['text']}\n{indonesian_subs[i]['text']}"
        bilingual_subs.append({
            'index': english_subs[i]['index'],
            'time': english_subs[i]['time'],
            'text': text
        })

    # 写入双语字幕文件
    with open(output_file, 'w', encoding='utf-8') as f:
        for sub in bilingual_subs:
            f.write(f"{sub['index']}\n")
            f.write(f"{sub['time']}\n")
            f.write(f"{sub['text']}\n")
            f.write("\n")

    print(f"✅ 双语字幕生成完成")
    print(f"   输出文件: {output_file}")
    print(f"   字幕条数: {len(bilingual_subs)}")

if __name__ == '__main__':
    if len(sys.argv) != 4:
        print("Penggunaan: python merge_bilingual_subtitles.py <english_srt> <indonesian_srt> <output_srt>")
        print("Catatan: argumen ke-2 kini subtitle Bahasa Indonesia (dulu Cina).")
        sys.exit(1)

    english_file = sys.argv[1]
    indonesian_file = sys.argv[2]
    output_file = sys.argv[3]

    merge_bilingual_subtitles(english_file, indonesian_file, output_file)
