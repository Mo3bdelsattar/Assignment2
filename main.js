// #1 :

const path = require("node:path");
function P() {
  console.log({ File: __filename, Dir: __dirname });
}
P();

//============ #2 :
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));

//============= #3 :
function getJoin(obj = {}) {
  return path.join(obj.dir, obj.name + obj.ext);
}

console.log(getJoin({ dir: "/folder", name: "app", ext: ".js" }));

//============= #4 :
function getExt(filePath1) {
  return path.extname(filePath1);
}
console.log(getExt("/docs/readme.md"));

//============= #5 :
function getExtName(filePath2) {
  const parsed = path.parse(filePath2);
  return { Name: parsed.name, Ext: parsed.ext };
}

console.log(getExtName("/home/app/main.js"));

//============== #6 :
function isPathAbsolute(pt) {
  return path.isAbsolute(pt);
}
console.log(isPathAbsolute("/home/app/main.js"));

//============== #7 :
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

//============== #8 :
function r(relPath) {
  return path.resolve(relPath);
}
console.log(r("./main.js"));

//=============== #9 :
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

//=============== #10 :
/* const fs = require("fs");
function del(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log(err);
    } else console.log("The file.txt is deleted.");
  });
}
del(path.resolve("fil.txt"));
 */



//============== #11 :
const fs = require("fs");
folderPath=path.resolve("mo.text")
function create(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    return "Success";
  } catch (err) {
    return err ;
  }
}
console.log(create(folderPath));


//============== #12 :
const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

//============== #13 :
const emitter2 = new EventEmitter();
emitter2.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
emitter2.emit("login", "Ahmed");

//============== #14 :
function readFileSyncAndLog(filePath) {
  const data = fs.readFileSync(filePath, "utf-8");
  console.log("the file content =>", data);
}
readFileSyncAndLog("./notes.txt");

//============== #15 :
function write(filePath, content) {
  fs.writeFile(filePath, content, "utf8", (err) => {
    if (err) console.log(err);
    else console.log("File saved successfully!");
  });
}
write("./async.txt", "Async save");

//=============== #16 :
function checkExists(path) {
  return fs.existsSync(path);
}
console.log(checkExists("./notes.txt"));

//=============== #17 :
const os = require("node:os");
function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}
console.log(getOSInfo());
