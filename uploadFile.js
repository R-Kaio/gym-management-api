const multer = require('multer');
const path = require('path');

// --- Upload de Imagens dos Planos  ---
const storagePlan = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, './public/plans');
  },
  filename: function(req, file, cb) {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (extname) {
      cb(null, Date.now() + "_" + Math.floor(Math.random() * 1000) + path.extname(file.originalname));
    } else {
      cb("Error: only .jpeg, .jpg, .png files are allowed!");
    }
  }
});

const uploadPlan = multer({
  storage: storagePlan,
  limits: { fileSize: 1024 * 1024 * 5 }, // 5MB
});

// --- Upload de Fotos dos Alunos ---
const storageMember = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, './public/members');
  },
  filename: function(req, file, cb) {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (extname) {
      cb(null, Date.now() + "_" + file.originalname);
    } else {
      cb("Error: only .jpeg, .jpg, .png files are allowed!");
    }
  }
});

const uploadMember = multer({
  storage: storageMember,
  limits: { fileSize: 1024 * 1024 * 5 }, // 5MB
});

// --- Upload de Fotos dos Instrutores ---
const storageInstructor = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, './public/instructors');
  },
  filename: function(req, file, cb) {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (extname) {
      cb(null, Date.now() + "_" + file.originalname);
    } else {
      cb("Error: only .jpeg, .jpg, .png files are allowed!");
    }
  }
});

const uploadInstructor = multer({
  storage: storageInstructor,
  limits: { fileSize: 1024 * 1024 * 5 }, // 5MB
});

module.exports = {
    uploadPlan,
    uploadMember,
    uploadInstructor,
};