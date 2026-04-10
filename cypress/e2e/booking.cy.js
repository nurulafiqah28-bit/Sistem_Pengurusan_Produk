describe('Sistem Produk', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5500');
  });

  it('Ujian Paparan - data table wujud', () => {
    cy.get('#productTable').should('exist');
  });

  it('Ujian Borang - tambah produk baru', () => {

    cy.get('#name').type('Produk A');
    cy.get('#category').type('Elektronik');
    cy.get('#price').type('100');

    cy.get('#productForm').submit();

    cy.contains('Produk A').should('exist');
  });

  it('Ujian Fungsi Hapus - padam rekod', () => {

    // tambah dulu produk untuk test delete
    cy.get('#name').type('Produk A');
    cy.get('#category').type('Elektronik');
    cy.get('#price').type('100');

    cy.get('#productForm').submit();

    // confirm wujud
    cy.contains('Produk A').should('exist');

    // klik delete
    cy.contains('Produk A')
      .parent()
      .within(() => {
        cy.get('.deleteBtn').click();
      });

    cy.contains('Produk A').should('not.exist');
  });

});