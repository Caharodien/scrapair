const { DataTypes } = require('sequelize');
const bcryptjs = require('bcryptjs');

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

  // Hash password before saving
  User.beforeCreate(async (user) => {
    if (user.password) {
      user.password = await bcryptjs.hash(user.password, 10);
    }
  });

  User.beforeUpdate(async (user) => {
    if (user.changed('password')) {
      user.password = await bcryptjs.hash(user.password, 10);
    }
  });

  // Method to verify password
  User.prototype.verifyPassword = async function(password) {
    return bcryptjs.compare(password, this.password);
  };

  // Association with Materials
  User.associate = (models) => {
    User.hasMany(models.Material, {
      foreignKey: 'businessUserId',
      as: 'materials'
    });
  };

  return User;
};
