const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    type: {
      type: DataTypes.ENUM('business', 'recycler'),
      allowNull: false,
      comment: 'User type: business owner or recycler'
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    businessName: {
      type: DataTypes.STRING(150),
      allowNull: true,
      comment: 'For business users'
    },
    companyName: {
      type: DataTypes.STRING(150),
      allowNull: true,
      comment: 'For recycler users'
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: {
        is: /^[\d\s\-\+\(\)]+$/
      }
    },
    specialization: {
      type: DataTypes.STRING(200),
      allowNull: true,
      comment: 'For recycler users - what they specialize in (Metals, Plastics, etc.)'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'users',
    timestamps: true,
    indexes: [
      {
        fields: ['email']
      },
      {
        fields: ['type']
      }
    ]
  });

  // Association with Materials
  User.associate = (models) => {
    User.hasMany(models.Material, {
      foreignKey: 'businessUserId',
      as: 'materials'
    });
  };

  return User;
};
