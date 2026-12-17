const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();



const sequelize = new Sequelize( 
    process.env.DATABASE_URL || 'sqlite:music-api.sqlite', 
    { logging: false }
);



const User = sequelize.define('User', {
	id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
	username: { type: DataTypes.STRING, allowNull: false, unique: true },
	email: { type: DataTypes.STRING, allowNull: false, unique: true },
	password: { type: DataTypes.STRING, allowNull: false },
});


const Admin = sequelize.define('Admin', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
	email: { type: DataTypes.STRING, allowNull: false, unique: true },
	password: { type: DataTypes.STRING, allowNull: false },

});


const Artist = sequelize.define('Artist', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, all},
    bio: { type: DataTypes.TEXT, allowNull: true },
}); 


const Music = sequelize.define('Music', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
	title: { type: DataTypes.STRING, allowNull: false },
	album: { type: DataTypes.STRING, allowNull: true },
	genre: { type: DataTypes.STRING, allowNull: true },
});


Artist.hasMany(Music, { foreignKey: 'artistId' });
Music.belongsTo(Artist, { foreignKey: 'artistId' });

module.exports = { sequelize, User, Admin, Artist, Music };






