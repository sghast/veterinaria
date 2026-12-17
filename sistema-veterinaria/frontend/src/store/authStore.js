import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      usuario: null,
      token: null,

      establecerSesion: (usuario, token) => {
        set({ usuario, token });
      },

      actualizarUsuario: (datos) => {
        set((state) => ({
          usuario: {
            ...state.usuario,
            ...datos
          }
        }));
      },

      cerrarSesion: () => {
        set({
          usuario: null,
          token: null
        });
      }
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        usuario: state.usuario,
        token: state.token
      })
    }
  )
);

export default useAuthStore;
