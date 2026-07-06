import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  projects: [],
  filteredProjects: [],
  selectedCategory: 'all',
  loading: false,
  error: null
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setProjects: (state, action) => {
      state.projects = action.payload;
      state.filteredProjects = state.selectedCategory === 'all'
        ? action.payload
        : action.payload.filter(p => p.category === state.selectedCategory);
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredProjects = action.payload === 'all'
        ? state.projects
        : state.projects.filter(p => p.category === action.payload);
    },
    addProject: (state, action) => {
      state.projects.push(action.payload);
      if (state.selectedCategory === 'all' || action.payload.category === state.selectedCategory) {
        state.filteredProjects.push(action.payload);
      }
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter(p => String(p.id) !== String(action.payload));
      state.filteredProjects = state.filteredProjects.filter(p => String(p.id) !== String(action.payload));
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const {
  setProjects,
  setCategory,
  addProject,
  deleteProject,
  setLoading,
  setError
} = projectSlice.actions;

export default projectSlice.reducer;
