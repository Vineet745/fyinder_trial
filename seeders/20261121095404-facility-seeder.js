'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('facilities', [
      {
        name: 'Library',
        description: 'Central library with books, journals, digital resources and study spaces.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Hostel',
        description: 'On-campus accommodation facilities for students.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Cafeteria',
        description: 'Food and refreshment services for students and staff.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'WiFi',
        description: 'Campus-wide high-speed internet connectivity.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Sports Complex',
        description: 'Sports grounds and facilities for indoor and outdoor activities.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Gymnasium',
        description: 'Fitness center equipped with exercise and workout equipment.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Computer Lab',
        description: 'Computer laboratories with modern systems and software.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Medical Center',
        description: 'On-campus medical assistance and basic healthcare services.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Transportation',
        description: 'University transportation services for students and staff.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Auditorium',
        description: 'Large hall for seminars, events, cultural activities and conferences.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Parking',
        description: 'Dedicated parking area for students, faculty and visitors.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Laboratories',
        description: 'Specialized laboratories for practical learning, research and experiments.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('facilities', null, {});
  }
};