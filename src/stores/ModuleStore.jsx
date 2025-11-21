import { makeAutoObservable, computed } from "mobx";

class ModuleStore {
  role = "faculty"; // "faculty" or "student"
  loading = false;
  toast = null; // {severity, message}
  // configurable hardcoded data
  batches = ["A - 2023", "B - 2023", "C - 2023"];
  students = [
    { id: "s1", name: "Alice", batch: "A - 2023" },
    { id: "s2", name: "Bob", batch: "B - 2023" }
  ];

  // example modules — can pre-fill or start empty
  modules = [
    {
      id: "m1",
      subject: "Database Systems",
      moduleName: "Relational Algebra",
      topics: ["RA basics", "Joins", "Projection", "Selection"],
      dateFrom: "2025-11-03",
      dateTo: "2025-11-09",
      title: "Week 1: Relational Algebra",
      numQuestions: 4,
      batch: "A - 2023",
      createdAt: new Date().toISOString()
    }
  ];

  constructor() {
    makeAutoObservable(this, {
      filteredForStudent: computed
    });
  }

  setRole(r) {
    this.role = r;
  }

  addModule(mod) {
    this.modules.push({
      ...mod,
      id: "m" + (this.modules.length + 1) + "_" + Date.now(),
      createdAt: new Date().toISOString()
    });
  }

  updateModule(id, updatedData) {
    const index = this.modules.findIndex((m) => m.id === id);
    if (index !== -1) {
      this.modules[index] = {
        ...this.modules[index],
        ...updatedData,
        updatedAt: new Date().toISOString()
      };
    }
  }

  deleteModule(id) {
    this.modules = this.modules.filter((m) => m.id !== id);
  }

  setLoading(state) {
    this.loading = state;
  }

  setToast(payload) {
    this.toast = payload;
    // auto-clear after 3 sec
    setTimeout(() => (this.toast = null), 3000);
  }

  // computed: for a sample "current student", filter modules by batch
  get filteredForStudent() {
    // in a real app we'd use logged-in student; here choose first student
    const student = this.students[0];
    if (!student) return [];
    return this.modules.filter((m) => m.batch === student.batch);
  }
}

const moduleStore = new ModuleStore();
export default moduleStore;