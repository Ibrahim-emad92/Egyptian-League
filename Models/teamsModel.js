const {sequelize,DataTypes}=require('../db');

const Team=sequelize.define('Team',{
    teamId:{
        type:DataTypes.STRING,
        autoIncrement:true,
        primaryKey:true
    },
    teamName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    colorShirt:{
        type:DataTypes.STRING
    }
},{timestamps:false})

module.exports=Team;