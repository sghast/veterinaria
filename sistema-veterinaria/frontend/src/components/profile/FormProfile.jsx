import PropTypes from "prop-types";

const FormularioPerfil = ({ perfil = {} }) => {
    const datosPerfil = perfil ?? {};

    return (

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className='font-black text-2xl mb-4 text-[#193e4b9b]'>Actualizar perfil</h2>
            <form >
                <div>
                    <label className="mb-2 block text-sm font-semibold">Nombre</label>
                    <input type="text" placeholder={datosPerfil.nombre ?? "Ingresa tu nombre"} className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Apellido</label>
                    <input type="text" placeholder={datosPerfil.apellido ?? "Ingresa tu apellido"} className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Dirección</label>
                    <input type="text" placeholder={datosPerfil.direccion ?? "Ingresa tu dirección"} className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                    <input type="number" placeholder={datosPerfil.celular ?? "Ingresa tu teléfono"} className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                    <input type="email" placeholder={datosPerfil.correo ?? "Ingresa tu correo"} className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                </div>

                <input
                    type="submit"
                    className='bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg 
                        hover:bg-gray-600 cursor-pointer transition-all'
                    value='Guardar cambios' />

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