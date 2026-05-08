import fs from "fs"

export function getData(path) {
    return JSON.parse(fs.readFileSync(path), "utf-8")
}

export function saveData(path, data) {
    fs.writeFileSync(path, JSON.stringify(data, null, 4))
}