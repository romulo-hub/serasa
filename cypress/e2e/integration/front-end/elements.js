export const ELEMENTS = {
  visit: "/web/index.php/auth/login",
  login: {
    username: ":nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input",
    password: ":nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input",
    buttonSubmit: ".oxd-button",
  },
  pim: {
    buttonAdd: '.oxd-button--medium:contains("Add")',

    firstName: 'input[name="firstName"]',
    middleName: 'input[name="middleName"]',
    lastName: 'input[name="lastName"]',

    employeeId: ".orangehrm-employee-form .oxd-grid-2 input",

    buttonSave: 'button[type="submit"]',
    searchEmployeeId:
      ":nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input",
    buttonSearch: ".oxd-form-actions > .oxd-button--secondary",
    tableFirstRow: ".oxd-table-card > .oxd-table-row",
    buttonEditRow: ".oxd-table-cell-actions .oxd-icon-button",
  },
  contactDetails: {
    tabContactDetails: '.orangehrm-tabs-item:contains("Contact Details")',
    telephoneHome:
      ":nth-child(6) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input",
    emailWork:
      ":nth-child(9) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input",
    buttonSave: ".oxd-form-actions > .oxd-button",
  },
};
