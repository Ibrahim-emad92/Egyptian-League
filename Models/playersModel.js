const {sequelize,DataTypes}=require('../db');

const Player=sequelize.define('Player',{
    playerID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true 
    },
    playerName: {
        type: DataTypes.STRING,
        allowNull: false 
    },
    age: {
        type: DataTypes.INTEGER 
    },
    position: { 
        type: DataTypes.STRING 
    },
    salary: { 
        type: DataTypes.DECIMAL(18, 2), 
        allowNull: false 
    }
},{timestamps:false})

Team.hasMany(Player,{foreigenKey:"teamId"});
Player.belongsTo(Team,{foreignKey:"teamId"})

module.exports=Player;