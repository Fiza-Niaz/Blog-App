import seedBlogs from "./blogs";

const defaultCategories = [
  "Technology",
  "Programming",
  "AI",
  "Web Development",
  "Education",
  "Lifestyle",
  "Design",
  "Business",
  "Science",
  "Travel"
];

const seedVersion = "2";

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function getBlogs() {
  if (localStorage.getItem("managedBlogs") !== null) {
    const managedBlogs = readList("managedBlogs");
    if (localStorage.getItem("managedBlogsSeedVersion") !== seedVersion) {
      const migratedBlogs = [...managedBlogs];
      seedBlogs.filter((blog) => blog.id > 6).forEach((blog) => {
        if (!migratedBlogs.some((existing) => String(existing.id) === String(blog.id))) {
          migratedBlogs.push(blog);
        }
      });
      localStorage.setItem("managedBlogs", JSON.stringify(migratedBlogs));
      localStorage.setItem("managedBlogsSeedVersion", seedVersion);
      return migratedBlogs;
    }
    return managedBlogs;
  }

  const storedBlogs = readList("blogs");
  return [...seedBlogs, ...storedBlogs.filter((stored) =>
    !seedBlogs.some((seed) => String(seed.id) === String(stored.id))
  )];
}

export function saveBlogs(blogs) {
  localStorage.setItem("managedBlogs", JSON.stringify(blogs));
  localStorage.setItem("managedBlogsSeedVersion", seedVersion);
}

export function getCategories() {
  if (localStorage.getItem("managedCategories") !== null) {
    const managedCategories = readList("managedCategories");
    if (localStorage.getItem("managedCategoriesSeedVersion") !== seedVersion) {
      const migratedCategories = [...managedCategories];
      defaultCategories.slice(6).forEach((name) => {
        if (!migratedCategories.some((category) => category.name === name)) {
          migratedCategories.push({ name });
        }
      });
      localStorage.setItem("managedCategories", JSON.stringify(migratedCategories));
      localStorage.setItem("managedCategoriesSeedVersion", seedVersion);
      return migratedCategories;
    }
    return managedCategories;
  }

  return defaultCategories.map((name) => ({ name }));
}

export function saveCategories(categories) {
  localStorage.setItem("managedCategories", JSON.stringify(categories));
  localStorage.setItem("managedCategoriesSeedVersion", seedVersion);
}

export function getUsers() {
  return readList("users");
}