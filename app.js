import { Sequelize } from "sequelize";
import { DataTypes } from "sequelize";

const sequelize = new Sequelize(
    "courses_db",
    "appuser",
    "apppass",
    {
        host: "127.0.0.1",
        port: 3306,
        dialect: "mysql"
    }
)

const Course = sequelize.define("Course", {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, allowNull: false},
    hours: {type: DataTypes.INTEGER, allowNull: false},
    is_active: {type: DataTypes.BOOLEAN, defaultValue: true}
})

function createDbAndTables(){
    try{
        sequelize.authenticate();
        sequelize.sync();
        console.log("the table is ready");
    } catch (error){
        console.log(`the problem is in create db: ${error}`);
    }
};

async function addCourse(name, hours, is_active = true){
    const user = await Course.create({name, hours, is_active});
    console.log(`Added course with id = ${user.id}`);
}

async function getActiveCourses(){
    const findActiveCourses = await Course.findAll({
        where: {
            is_active: true
        }
    })
    return findActiveCourses
}

createDbAndTables();
await addCourse("SQL Basics", 20, true);
await addCourse("Python Intro", 30, true);
await addCourse("Legacy System", 10, false);
const getActiveCourse = await getActiveCourses();
console.log("Active courses:");
for (let activeCourse of getActiveCourse){
    console.log(`id: ${activeCourse.id}, name: ${activeCourse.name}, hours: ${activeCourse.hours}, is_active = active`);
};
// sequelize.close();