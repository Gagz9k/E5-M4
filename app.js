const { sequelize, conectarDB } = require('./database');
const Producto = require('./models/Producto');

// CREATE
async function crearProducto(nombre, precio) {
  try {
    const nuevoProducto = await Producto.create({ nombre, precio });
    console.log('Producto creado:', nuevoProducto.toJSON());
    return nuevoProducto;
  } catch (error) {
    console.error('Error al crear el producto:', error.message);
    throw error;
  }
}

// READ - todos
async function obtenerProductos() {
  try {
    const productos = await Producto.findAll();
    console.log('Todos los productos:');
    productos.forEach((producto) => console.log(producto.toJSON()));
    return productos;
  } catch (error) {
    console.error('Error al obtener productos:', error.message);
    throw error;
  }
}

// READ - por ID
async function obtenerProductoPorId(id) {
  try {
    const producto = await Producto.findByPk(id);

    if (!producto) {
      console.log(`No se encontró un producto con ID ${id}.`);
      return null;
    }

    console.log('Producto encontrado:', producto.toJSON());
    return producto;
  } catch (error) {
    console.error('Error al obtener producto por ID:', error.message);
    throw error;
  }
}

// UPDATE
async function actualizarProducto(id, nuevosDatos) {
  try {
    const [filasActualizadas] = await Producto.update(nuevosDatos, {
      where: { id },
    });

    if (filasActualizadas === 0) {
      console.log(`No se encontró un producto con ID ${id} para actualizar.`);
      return null;
    }

    const productoActualizado = await Producto.findByPk(id);
    console.log('Producto actualizado:', productoActualizado.toJSON());
    return productoActualizado;
  } catch (error) {
    console.error('Error al actualizar el producto:', error.message);
    throw error;
  }
}

// DELETE
async function eliminarProducto(id) {
  try {
    const filasEliminadas = await Producto.destroy({
      where: { id },
    });

    if (filasEliminadas === 0) {
      console.log(`No se encontró un producto con ID ${id} para eliminar.`);
      return false;
    }

    console.log(`Producto con ID ${id} eliminado correctamente.`);
    return true;
  } catch (error) {
    console.error('Error al eliminar el producto:', error.message);
    throw error;
  }
}

async function main() {
  try {
    await conectarDB();

    // Crea la tabla si no existe
    await sequelize.sync();
    console.log('Modelos sincronizados correctamente.');

    console.log('\n--- CREAR ---');
    const producto1 = await crearProducto('Laptop', 1200.5);
    const producto2 = await crearProducto('Mouse Gamer', 45.99);

    console.log('\n--- LEER TODOS ---');
    await obtenerProductos();

    console.log('\n--- LEER POR ID ---');
    await obtenerProductoPorId(producto1.id);

    console.log('\n--- ACTUALIZAR ---');
    await actualizarProducto(producto1.id, { precio: 1150.0 });

    console.log('\n--- ELIMINAR ---');
    await eliminarProducto(producto2.id);

    console.log('\n--- ESTADO FINAL ---');
    await obtenerProductos();
  } catch (error) {
    console.error('Error en la ejecución principal:', error.message);
  } finally {
    await sequelize.close();
    console.log('\nConexión cerrada.');
  }
}

main();