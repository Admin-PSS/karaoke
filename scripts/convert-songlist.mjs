import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import XLSX from 'xlsx'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SOURCE = path.join(__dirname, '..', 'SongList.xlsx')
const OUT_DIR = path.join(__dirname, '..', 'public', 'data')
const OUT_FILE = path.join(OUT_DIR, 'songs.json')

const workbook = XLSX.readFile(SOURCE)
const sheet = workbook.Sheets['Files']
const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' })

const songs = rows
  .filter((row) => row.ID && row.SongName)
  .map((row) => ({
    id: String(row.ID).trim(),
    songName: String(row.SongName).trim(),
    singer: String(row.Singer || '').trim(),
    album: String(row.Album || '').trim(),
    remark: String(row.Remark || '').trim(),
    link: String(row.Link || '').trim(),
    singerType: String(row.SingerType || '').trim(),
  }))

mkdirSync(OUT_DIR, { recursive: true })
writeFileSync(OUT_FILE, JSON.stringify(songs))

console.log(`Wrote ${songs.length} songs to ${path.relative(process.cwd(), OUT_FILE)}`)
