import { configureStore } from "@reduxjs/toolkit";
import funcionarioLogadoReducer from "./src/slices/funcionarioLogadoSlice";

const store = configureStore({
  reducer: {
    funcionarioLogado: funcionarioLogadoReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;