import fs from 'fs';
import path from 'path';
import { projectsData } from '../data/projects';
import { skillsData } from '../data/skills';
import { experienceData } from '../data/experience';
import { testimonialsData } from '../data/testimonials';

const DB_FILE_PATH = path.join(process.cwd(), 'data-store.json');

// Initialize the database with seed data if it doesn't exist
function initDb() {
  if (!fs.existsSync(DB_FILE_PATH)) {
    const initialData = {
      projects: projectsData,
      skills: skillsData,
      experience: experienceData,
      testimonials: testimonialsData,
      messages: [] // submissions
    };
    
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

// Read database contents
export function readDb() {
  initDb();
  try {
    const fileContent = fs.readFileSync(DB_FILE_PATH, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading JSON database:', error);
    return {
      projects: [],
      skills: [],
      experience: [],
      testimonials: [],
      messages: []
    };
  }
}

// Write database contents
export function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error writing to JSON database:', error);
    return false;
  }
}

// Collections helper functions
export function getCollection(name) {
  const db = readDb();
  return db[name] || [];
}

export function saveToCollection(name, item) {
  const db = readDb();
  if (!db[name]) db[name] = [];
  
  // Assign random/sequence id if missing
  if (!item.id) {
    item.id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
  }
  
  db[name].push(item);
  writeDb(db);
  return item;
}

export function updateInCollection(name, id, updatedItem) {
  const db = readDb();
  if (!db[name]) return null;
  
  const index = db[name].findIndex(item => String(item.id) === String(id));
  if (index === -1) return null;
  
  db[name][index] = { ...db[name][index], ...updatedItem, id };
  writeDb(db);
  return db[name][index];
}

export function deleteFromCollection(name, id) {
  const db = readDb();
  if (!db[name]) return false;
  
  const originalLength = db[name].length;
  db[name] = db[name].filter(item => String(item.id) !== String(id));
  
  if (db[name].length === originalLength) return false;
  
  writeDb(db);
  return true;
}
