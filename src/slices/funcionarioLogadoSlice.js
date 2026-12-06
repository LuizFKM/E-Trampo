import { createSlice } from "@reduxjs/toolkit";

export const funcionarioLogadoSlice = createSlice({
  name: "funcionarioLogado",
  initialState: {
    funcionarioLogado: null,
  },
  reducers: {
    setFuncionarioLogado: (state, action) => {
      state.funcionarioLogado = action.payload;
    },
    removerFuncionarioLogado: (state) => {
      state.funcionarioLogado = null;
    },
  },
});

export const { setFuncionarioLogado, removerFuncionarioLogado } =
  funcionarioLogadoSlice.actions;

export default funcionarioLogadoSlice.reducer;