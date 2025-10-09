export const CreateUserExample = {
  'application/json': {
    examples: {
      ok: {
        value: { id: 1, nome: 'Gabriel', email: 'gabriel@teste.com' },
      },
    },
  },
};

export const LoginExample = {
  'application/json': {
    examples: {
      ok: {
        value: {
          access_token: 'eyhSfdahJ...',
          user: { id: 1, email: 'gabriel@teste.com' },
        },
      },
    },
  },
};

export const EmpreendimentoExample = {
  'application/json': {
    examples: {
      ok: {
        value: {
          id: 1,
          nome: 'Residencial Portal das Flores',
          cidade: 'São José do Rio Preto',
          uf: 'SP',
        },
      },
    },
  },
};

export const UnidadeListExample = {
  'application/json': {
    examples: {
      ok: {
        value: {
          total: 10,
          page: 1,
          limit: 10,
          order: 'asc',
          data: [
            {
              id: 3,
              empreendimentoId: 3,
              empreendimento: {
                id: 3,
                nome: 'Residencial Vivendas',
                cidade: 'Rio de Janeiro',
                uf: 'RJ',
              },
              torre: 'B',
              numero: '35',
              area_privativa: '52.43',
              preco: '200000.00',
              status: 'VENDIDO',
            },
            {
              id: 4,
              empreendimentoId: 3,
              empreendimento: {
                id: 3,
                nome: 'Residencial Vivendas',
                cidade: 'Rio de Janeiro',
                uf: 'RJ',
              },
              torre: 'B',
              numero: '34',
              area_privativa: '52.43',
              preco: '250000.00',
              status: 'RESERVADO',
            },
          ],
        },
      },
    },
  },
};

export const UnidadeExample = {
  'application/json': {
    examples: {
      ok: {
        value: {
          id: 10,
          empreendimentoId: 3,
          torre: 'A',
          numero: '316',
          area_privativa: '62.43',
          preco: '450000.00',
          status: 'DISPONIVEL',
        },
      },
    },
  },
};

export const FavoritoAddExample = {
  'application/json': {
    examples: {
      created: {
        summary: 'Favorito adicionado',
        value: {
          id: 1,
          userId: 12,
          unidadeId: 35,
          createdAt: '2025-10-09T03:21:37.000Z',
        },
      },
    },
  },
};

export const ListFavoritosExample = {
  'application/json': {
    examples: {
      ok: {
        value: {
          total: 8,
          page: 1,
          limit: 2,
          data: [
            {
              id: 7,
              empreendimentoId: 3,
              torre: 'A',
              numero: '315',
              area_privativa: '62.43',
              preco: '450000.00',
              status: 'DISPONIVEL',
            },
            {
              id: 8,
              empreendimentoId: 3,
              torre: 'A',
              numero: '316',
              area_privativa: '62.43',
              preco: '450000.00',
              status: 'DISPONIVEL',
            },
          ],
        },
      },
    },
  },
};

export const RelatoriosPorStatusExample = {
  'application/json': {
    examples: {
      ok: {
        value: { DISPONIVEL: 5, RESERVADO: 2, VENDIDO: 1 },
      },
    },
  },
};

export const RelatoriosPorCidadeExample = {
  'application/json': {
    examples: {
      ok: {
        value: {
          data: [
            {
              cidade: 'Rio de Janeiro',
              total: 6,
            },
            {
              cidade: 'São José do Rio Preto',
              total: 1,
            },
            {
              cidade: 'São Paulo',
              total: 1,
            },
          ],
        },
      },
    },
  },
};
