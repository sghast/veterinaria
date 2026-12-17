import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import { actualizarPerfil } from "../../services/authService";

const FormularioPerfil = ({ perfil = {} }) => {
    const { actualizarUsuario } = useAuth();
    const [datos, setDatos] = useState({
        nombre: "",
        apellido: "",
        direccion: "",
        celular: ""
    });
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        setDatos({
            nombre: perfil?.nombre ?? "",
            apellido: perfil?.apellido ?? "",
            direccion: perfil?.direccion ?? "",
            celular: perfil?.celular ?? ""
        });
    }, [perfil]);

    const manejarCambio = (event) => {
        const { name, value } = event.target;
        setDatos((datosActuales) => ({
            ...datosActuales,
            [name]: value
        }));
    };

    const manejarEnvio = async (event) => {
        event.preventDefault();
        setMensaje("");
        setError("");
        setGuardando(true);

        try {
            const respuesta = await actualizarPerfil(datos);
            actualizarUsuario(respuesta.usuario);
            setMensaje(respuesta.mensaje);
        } catch (errorActual) {
            setError(
                errorActual.response?.data?.mensaje ||
                "No se pudo actualizar el perfil"
            );
        } finally {
            setGuardando(false);
        }
    };

    return (

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className='font-black text-2xl mb-4 text-[#193e4b9b]'>Actualizar perfil</h2>
            <form onSubmit={manejarEnvio}>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Nombre</label>
                    <input name="nombre" type="text" value={datos.nombre} onChange={manejarCambio} required className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Apellido</label>
                    <input name="apellido" type="text" value={datos.apellido} onChange={manejarCambio} required className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Dirección</label>
                    <input name="direccion" type="text" value={datos.direccion} onChange={manejarCambio} required className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                    <input name="celular" type="tel" inputMode="numeric" pattern="[0-9]{10}" value={datos.celular} onChange={manejarCambio} required className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                    <input type="email" value={perfil?.correo ?? ""} readOnly className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>

                {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
                {mensaje && <p role="status" className="text-green-600 text-sm">{mensaje}</p>}

                <input
                    type="submit"
                    className='bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg 
                        hover:bg-gray-600 cursor-pointer transition-all'
                    value={guardando ? "Guardando..." : "Guardar cambios"}
                    disabled={guardando} />

            </form>
        </div>

    )
}

FormularioPerfil.propTypes = {
    perfil: PropTypes.shape({
        nombre: PropTypes.string,
        apellido: PropTypes.string,
        direccion: PropTypes.string,
        celular: PropTypes.string,
        correo: PropTypes.string
    })
};

export default FormularioPerfil