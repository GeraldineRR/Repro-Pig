import { Sequelize } from "sequelize";
//como parametros va el nombre de la db, el usuario de la db,la contraseña,{el servidor y el tipo de base de datos}
const db = new Sequelize("repropig", "root", '', {
  host: "localhost",
  dialect: "mysql",
});

export default db;