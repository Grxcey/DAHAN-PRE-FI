module.exports = (sequelize, DataTypes) => {
    const Match = sequelize.define("Match", {
        home_team_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
       away_team_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        schedule_date: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        home_score: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        away_score: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        winner_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });
    Match.associate = (models) => {
        Match.belongsTo(models.Team, {
            foreforeignKey: "home_Match_id",
        });
        Match.belongsTo(models.Team, {
            foreforeignKey: "away_Match_id",
        });
        Match.belongsTo(models.Team, {
            foreforeignKey: "winner_Match_id",
        });
    };
            
    return Team;
};