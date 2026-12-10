/* 01. Dados dos produtos — informações confirmadas */

let produtos = [
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Clarissa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-clarissa.jpeg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Clarissa\",\"assets/imagens/produtos/vestido-clarissa.jpeg\"]",
        "slug": "vestido-clarissa",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-e89db5780c26e3e5",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-clarissa.jpeg",
                "tamanhos": null,
                "codigoFornecedor": null,
                "precoRegular": 379.81,
                "sourceIdentity": "ocorrencia:h.32c79f3461ce27_21:produto:1"
            },
            {
                "id": "v-bae4c869ac2b29b3",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-clarissa-variacao-2-5aad6ddf0200.jpg",
                "tamanhos": null,
                "codigoFornecedor": null,
                "precoRegular": 379.81,
                "sourceIdentity": "ocorrencia:h.4565c6ef8dfdce3e_10:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mariel",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-mariel.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Mariel\",\"assets/imagens/produtos/vestido-mariel.jpg\"]",
        "slug": "vestido-mariel",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-1df5b994c0bdfe11",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-mariel.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 341.81,
                "sourceIdentity": "ocorrencia:h.9bbed6bd0de0175_10:produto:1"
            },
            {
                "id": "v-911c34edf5d12efc",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-mariel-variacao-2-1d16dcdfaa3e.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 341.81,
                "sourceIdentity": "ocorrencia:h.530c0cfc4d4aee2b_15:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Gleide",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-gleide.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Gleide\",\"assets/imagens/produtos/vestido-gleide.jpg\"]",
        "slug": "vestido-gleide",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mariana",
        "codigoFornecedor": "01367",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-mariana.jpg",
        "identityKey": "codigo:01367",
        "slug": "vestido-mariana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Karol",
        "codigoFornecedor": "01416",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-karol.jpg",
        "identityKey": "codigo:01416",
        "slug": "vestido-karol",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-ana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Ana\",\"assets/imagens/produtos/vestido-ana.jpg\"]",
        "slug": "vestido-ana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Camily",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","GG","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-camily.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Camily\",\"assets/imagens/produtos/vestido-camily.jpg\"]",
        "slug": "vestido-camily",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Stella",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-stella.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Stella\",\"assets/imagens/produtos/vestido-stella.jpg\"]",
        "slug": "vestido-stella",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Priscila",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 410.21,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-priscila.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Priscila\",\"assets/imagens/produtos/vestido-priscila.jpg\"]",
        "slug": "vestido-priscila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Sindy",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","GG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-sindy.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Sindy\",\"assets/imagens/produtos/vestido-sindy.jpg\"]",
        "slug": "vestido-sindy",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Clara",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-clara.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Clara\",\"assets/imagens/produtos/vestido-clara.jpg\"]",
        "slug": "vestido-clara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Grace",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-grace.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Grace\",\"assets/imagens/produtos/vestido-grace.jpg\"]",
        "slug": "vestido-grace",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lais",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-lais.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Lais\",\"assets/imagens/produtos/vestido-lais.jpg\"]",
        "slug": "vestido-lais",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Julieta",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-julieta.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Julieta\",\"assets/imagens/produtos/vestido-julieta.jpg\"]",
        "slug": "vestido-julieta",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-5663e02011e5bae9",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-julieta.jpg",
                "tamanhos": [
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 436.81,
                "sourceIdentity": "ocorrencia:h.4565c6ef8dfdce3e_5:produto:1"
            },
            {
                "id": "v-65f09bf41b6ecc48",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-julieta-variacao-2-1b3498ab6a91.jpg",
                "tamanhos": [
                    "M",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 436.81,
                "sourceIdentity": "ocorrencia:h.4565c6ef8dfdce3e_15:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Dinah",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-dinah.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Dinah\",\"assets/imagens/produtos/vestido-dinah.jpg\"]",
        "slug": "vestido-dinah",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Tamara",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 408.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-tamara.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Tamara\",\"assets/imagens/produtos/vestido-tamara.jpg\"]",
        "slug": "vestido-tamara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Janete",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-janete.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Janete\",\"assets/imagens/produtos/vestido-janete.jpg\"]",
        "slug": "vestido-janete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cecy",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-cecy.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Cecy\",\"assets/imagens/produtos/vestido-cecy.jpg\"]",
        "slug": "vestido-cecy",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Malu",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-malu.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Malu\",\"assets/imagens/produtos/vestido-malu.jpg\"]",
        "slug": "vestido-malu",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Carla",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-carla.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Carla\",\"assets/imagens/produtos/vestido-carla.jpg\"]",
        "slug": "vestido-carla",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lenita",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-lenita.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Lenita\",\"assets/imagens/produtos/vestido-lenita.jpg\"]",
        "slug": "vestido-lenita",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Thaila",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-thaila.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Thaila\",\"assets/imagens/produtos/vestido-thaila.jpg\"]",
        "slug": "vestido-thaila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Jennifer",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-jennifer.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Jennifer\",\"assets/imagens/produtos/vestido-jennifer.jpg\"]",
        "slug": "vestido-jennifer",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Carolina",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "C/ zíper C/ botões não funcionais Tecido sedinha estampada",
        "imagem": "assets/imagens/produtos/vestido-carolina.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Carolina\",\"assets/imagens/produtos/vestido-carolina.jpg\"]",
        "slug": "vestido-carolina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Suzete",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "Botões não funcionais / com zíper Tecido crepe c/ elastano",
        "imagem": "assets/imagens/produtos/vestido-suzete.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Suzete\",\"assets/imagens/produtos/vestido-suzete.jpg\"]",
        "slug": "vestido-suzete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Emília",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-emilia.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Emília\",\"assets/imagens/produtos/vestido-emilia.jpg\"]",
        "slug": "vestido-emilia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Laila",
        "codigoFornecedor": "01404",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-laila.jpg",
        "identityKey": "codigo:01404",
        "slug": "vestido-laila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Analise",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-analise.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Analise\",\"assets/imagens/produtos/vestido-analise.jpg\"]",
        "slug": "vestido-analise",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Nicole",
        "codigoFornecedor": "01419",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-nicole.jpg",
        "identityKey": "codigo:01419",
        "slug": "vestido-nicole",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Tamires",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "C/ zíper C/ botões não funcionais Tecido malha Jacar",
        "imagem": "assets/imagens/produtos/vestido-tamires.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Tamires\",\"assets/imagens/produtos/vestido-tamires.jpg\"]",
        "slug": "vestido-tamires",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Jade",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-jade.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Jade\",\"assets/imagens/produtos/vestido-jade.jpg\"]",
        "slug": "vestido-jade",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Gislaine",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-gislaine.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Gislaine\",\"assets/imagens/produtos/vestido-gislaine.jpg\"]",
        "slug": "vestido-gislaine",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Solange",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-solange.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Solange\",\"assets/imagens/produtos/vestido-solange.jpg\"]",
        "slug": "vestido-solange",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Úrsula",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "50"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-ursula.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Úrsula\",\"assets/imagens/produtos/vestido-ursula.jpg\"]",
        "slug": "vestido-ursula",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Maitê",
        "codigoFornecedor": "01049",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-maite.jpg",
        "identityKey": "codigo:01049",
        "slug": "vestido-maite",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Anne",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-anne.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Anne\",\"assets/imagens/produtos/vestido-anne.png\"]",
        "slug": "vestido-anne",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lorena",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-lorena.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Lorena\",\"assets/imagens/produtos/vestido-lorena.jpg\"]",
        "slug": "vestido-lorena",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Jordana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-jordana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Jordana\",\"assets/imagens/produtos/vestido-jordana.jpg\"]",
        "slug": "vestido-jordana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Sandra",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-sandra.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Sandra\",\"assets/imagens/produtos/vestido-sandra.jpg\"]",
        "slug": "vestido-sandra",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Joana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-joana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Joana\",\"assets/imagens/produtos/vestido-joana.jpg\"]",
        "slug": "vestido-joana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Juliana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-juliana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Juliana\",\"assets/imagens/produtos/vestido-juliana.jpg\"]",
        "slug": "vestido-juliana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Marion",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-marion.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Marion\",\"assets/imagens/produtos/vestido-marion.jpg\"]",
        "slug": "vestido-marion",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Jaqueline",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-jaqueline.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Jaqueline\",\"assets/imagens/produtos/vestido-jaqueline.jpg\"]",
        "slug": "vestido-jaqueline",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ayla",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-ayla.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Ayla\",\"assets/imagens/produtos/vestido-ayla.jpg\"]",
        "slug": "vestido-ayla",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Zuleica",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-zuleica.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Zuleica\",\"assets/imagens/produtos/vestido-zuleica.jpg\"]",
        "slug": "vestido-zuleica",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Olga",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-olga.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Olga\",\"assets/imagens/produtos/vestido-olga.jpg\"]",
        "slug": "vestido-olga",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Alexa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-alexa.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Alexa\",\"assets/imagens/produtos/vestido-alexa.jpg\"]",
        "slug": "vestido-alexa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Adele",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-adele.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Adele\",\"assets/imagens/produtos/vestido-adele.jpg\"]",
        "slug": "vestido-adele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Leonora",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-leonora.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Leonora\",\"assets/imagens/produtos/vestido-leonora.jpg\"]",
        "slug": "vestido-leonora",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Salete",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 512.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-salete.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Salete\",\"assets/imagens/produtos/vestido-salete.jpg\"]",
        "slug": "vestido-salete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Roberta",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-roberta.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Roberta\",\"assets/imagens/produtos/vestido-roberta.jpg\"]",
        "slug": "vestido-roberta",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Julia",
        "codigoFornecedor": "01057",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-julia.png",
        "identityKey": "codigo:01057",
        "slug": "vestido-julia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Rebeca",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-rebeca.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Rebeca\",\"assets/imagens/produtos/vestido-rebeca.jpg\"]",
        "slug": "vestido-rebeca",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lavinia",
        "codigoFornecedor": "01113",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-lavinia.jpg",
        "identityKey": "codigo:01113",
        "slug": "vestido-lavinia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Estela",
        "codigoFornecedor": "01221",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-estela.jpg",
        "identityKey": "codigo:01221",
        "slug": "vestido-estela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Dandara",
        "codigoFornecedor": "01168",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-dandara.jpg",
        "identityKey": "codigo:01168",
        "slug": "vestido-dandara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Tânia",
        "codigoFornecedor": "01102",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-tania.png",
        "identityKey": "codigo:01102",
        "slug": "vestido-tania",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Jessica",
        "codigoFornecedor": "01254",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-jessica.png",
        "identityKey": "codigo:01254",
        "slug": "vestido-jessica",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Leia",
        "codigoFornecedor": "01035",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-leia.jpg",
        "identityKey": "codigo:01035",
        "slug": "vestido-leia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Celina",
        "codigoFornecedor": "01201",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-celina.jpg",
        "identityKey": "codigo:01201",
        "slug": "vestido-celina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cacilda",
        "codigoFornecedor": "01162",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "48",
            "50"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-cacilda.jpg",
        "identityKey": "codigo:01162",
        "slug": "vestido-cacilda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Telma",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-telma.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Telma\",\"assets/imagens/produtos/vestido-telma.jpg\"]",
        "slug": "vestido-telma",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Pamela",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-pamela.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Pamela\",\"assets/imagens/produtos/vestido-pamela.jpg\"]",
        "slug": "vestido-pamela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Gisele",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-gisele.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Gisele\",\"assets/imagens/produtos/vestido-gisele.jpg\"]",
        "slug": "vestido-gisele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Aurora",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-aurora.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Aurora\",\"assets/imagens/produtos/vestido-aurora.jpg\"]",
        "slug": "vestido-aurora",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Sônia",
        "codigoFornecedor": "01351",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-sonia.jpg",
        "identityKey": "codigo:01351",
        "slug": "vestido-sonia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Letícia",
        "codigoFornecedor": "01207",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-leticia.jpg",
        "identityKey": "codigo:01207",
        "slug": "vestido-leticia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Emily",
        "codigoFornecedor": "01289",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-emily.jpg",
        "identityKey": "codigo:01289",
        "slug": "vestido-emily",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Vivien",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-vivien.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Vivien\",\"assets/imagens/produtos/vestido-vivien.jpg\"]",
        "slug": "vestido-vivien",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Sofia",
        "codigoFornecedor": "01415",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-sofia.jpg",
        "identityKey": "codigo:01415",
        "slug": "vestido-sofia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Isadora",
        "codigoFornecedor": "01336",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "Botões funcionais Tecido Jeans",
        "imagem": "assets/imagens/produtos/vestido-isadora.jpg",
        "identityKey": "codigo:01336",
        "slug": "vestido-isadora",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Flora",
        "codigoFornecedor": "01424",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-flora.jpg",
        "identityKey": "codigo:01424",
        "slug": "vestido-flora",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Guta",
        "codigoFornecedor": "01425",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-guta.jpg",
        "identityKey": "codigo:01425",
        "slug": "vestido-guta",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Eliana",
        "codigoFornecedor": "01364",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-eliana.jpg",
        "identityKey": "codigo:01364",
        "slug": "vestido-eliana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Isaura",
        "codigoFornecedor": "01257",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-isaura.jpg",
        "identityKey": "codigo:01257",
        "slug": "vestido-isaura",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Simône",
        "codigoFornecedor": "01350",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-simone.jpg",
        "blackFriday": false,
        "ordemCatalogo": 5,
        "descricao": "Com zíper. Tecido Crepe de Pêssego",
        "identityKey": "codigo:01350",
        "slug": "vestido-simone"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Raquel",
        "codigoFornecedor": "01342",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-raquel.jpg",
        "identityKey": "codigo:01342",
        "slug": "vestido-raquel",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Vera",
        "codigoFornecedor": "01343",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-vera.jpg",
        "identityKey": "codigo:01343",
        "slug": "vestido-vera",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Suzana",
        "codigoFornecedor": "01361",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 322.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-suzana.jpg",
        "identityKey": "codigo:01361",
        "slug": "vestido-suzana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mayumi",
        "codigoFornecedor": "01365",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-mayumi.jpg",
        "identityKey": "codigo:01365",
        "slug": "vestido-mayumi",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Thaís",
        "codigoFornecedor": "01360",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-thais.jpg",
        "identityKey": "codigo:01360",
        "slug": "vestido-thais",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Edite",
        "codigoFornecedor": "00479",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-edite.jpg",
        "identityKey": "codigo:00479",
        "slug": "vestido-edite",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Geane",
        "codigoFornecedor": "01092",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-geane.jpg",
        "identityKey": "codigo:01092",
        "slug": "vestido-geane",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Sol",
        "codigoFornecedor": "01281",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-sol.jpg",
        "identityKey": "codigo:01281",
        "slug": "vestido-sol",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Elis",
        "codigoFornecedor": "00954",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-elis.jpg",
        "identityKey": "codigo:00954",
        "slug": "vestido-elis",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Kyara",
        "codigoFornecedor": "01100",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-kyara.jpg",
        "identityKey": "codigo:01100",
        "slug": "vestido-kyara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Elizabeth",
        "codigoFornecedor": "01231",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-elizabeth.jpg",
        "identityKey": "codigo:01231",
        "slug": "vestido-elizabeth",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Silmara",
        "codigoFornecedor": "00187",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-silmara.jpg",
        "identityKey": "codigo:00187",
        "slug": "vestido-silmara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Fernanda",
        "codigoFornecedor": "00964",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/vestido-fernanda.jpg",
        "identityKey": "codigo:00964",
        "slug": "vestido-fernanda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Jussara",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-jussara.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Jussara\",\"assets/imagens/produtos/blusa-jussara.png\"]",
        "slug": "blusa-jussara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Soraya",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 161.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-soraya.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Soraya\",\"assets/imagens/produtos/blusa-soraya.png\"]",
        "slug": "blusa-soraya",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Jêssica",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-jessica.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Jêssica\",\"assets/imagens/produtos/blusa-jessica.png\"]",
        "slug": "blusa-jessica",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Katy",
        "codigoFornecedor": "01397",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-katy.png",
        "identityKey": "codigo:01397",
        "slug": "blusa-katy",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Adele",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-adele.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Adele\",\"assets/imagens/produtos/blusa-adele.png\"]",
        "slug": "blusa-adele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Sofia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 144.21,
        "precoBlackFriday": null,
        "tamanhos": ["GG","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-sofia.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Sofia\",\"assets/imagens/produtos/blusa-sofia.png\"]",
        "slug": "blusa-sofia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Charlote",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-charlote.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Charlote\",\"assets/imagens/produtos/blusa-charlote.png\"]",
        "slug": "blusa-charlote",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Emanuelly",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 222.11,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-emanuelly.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Emanuelly\",\"assets/imagens/produtos/blusa-emanuelly.png\"]",
        "slug": "blusa-emanuelly",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Helena",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.98,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-helena.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Helena\",\"assets/imagens/produtos/blusa-helena.png\"]",
        "slug": "blusa-helena",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-992fc132dd5ad988",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blusa-helena.png",
                "tamanhos": [
                    "48",
                    "50",
                    "52",
                    "54"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.98,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_43:produto:1"
            },
            {
                "id": "v-d4bae5211c6c66b4",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blusa-helena-variacao-2-714a1c48ab81.png",
                "tamanhos": [
                    "48",
                    "50",
                    "52",
                    "54"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.98,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_64:produto:1"
            },
            {
                "id": "v-6b8e6c12f2caee2d",
                "nome": "Variação 3",
                "imagem": "assets/imagens/produtos/blusa-helena-variacao-3-898ac23fe8d8.png",
                "tamanhos": [
                    "48",
                    "50",
                    "52",
                    "54"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.98,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_53:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Debora",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-debora.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Debora\",\"assets/imagens/produtos/blusa-debora.png\"]",
        "slug": "blusa-debora",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Agatha",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-agatha.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Agatha\",\"assets/imagens/produtos/blusa-agatha.png\"]",
        "slug": "blusa-agatha",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Andreza",
        "codigoFornecedor": "01101",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-andreza.png",
        "identityKey": "codigo:01101",
        "slug": "blusa-andreza",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Vera",
        "codigoFornecedor": "00598",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-vera.png",
        "identityKey": "codigo:00598",
        "slug": "blusa-vera",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Valentina",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-valentina.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Valentina\",\"assets/imagens/produtos/blusa-valentina.png\"]",
        "slug": "blusa-valentina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Kelly",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-kelly.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Kelly\",\"assets/imagens/produtos/blusa-kelly.png\"]",
        "slug": "blusa-kelly",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Tânia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 142.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-tania.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Tânia\",\"assets/imagens/produtos/blusa-tania.png\"]",
        "slug": "blusa-tania",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Patrícia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-patricia.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Patrícia\",\"assets/imagens/produtos/blusa-patricia.png\"]",
        "slug": "blusa-patricia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Marta",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-marta.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Marta\",\"assets/imagens/produtos/blusa-marta.png\"]",
        "slug": "blusa-marta",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Guta",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-guta.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Guta\",\"assets/imagens/produtos/blusa-guta.png\"]",
        "slug": "blusa-guta",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Bruna",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-bruna.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Bruna\",\"assets/imagens/produtos/blusa-bruna.png\"]",
        "slug": "blusa-bruna",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Melissa",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","GG","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-melissa.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Melissa\",\"assets/imagens/produtos/blusa-melissa.png\"]",
        "slug": "blusa-melissa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Lenita",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","GG","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-lenita.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Lenita\",\"assets/imagens/produtos/blusa-lenita.png\"]",
        "slug": "blusa-lenita",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Lavinia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-lavinia.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Lavinia\",\"assets/imagens/produtos/blusa-lavinia.png\"]",
        "slug": "blusa-lavinia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Fabiola",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-fabiola.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Fabiola\",\"assets/imagens/produtos/blusa-fabiola.png\"]",
        "slug": "blusa-fabiola",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Catarina",
        "codigoFornecedor": "01362",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-catarina.png",
        "identityKey": "codigo:01362",
        "slug": "blusa-catarina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Yara",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-yara.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Yara\",\"assets/imagens/produtos/blusa-yara.png\"]",
        "slug": "blusa-yara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Valesca",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P","M"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-valesca.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Valesca\",\"assets/imagens/produtos/blusa-valesca.png\"]",
        "slug": "blusa-valesca",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Lais",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-lais.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Lais\",\"assets/imagens/produtos/blusa-lais.png\"]",
        "slug": "blusa-lais",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Mari",
        "codigoFornecedor": "01294",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-mari.png",
        "identityKey": "codigo:01294",
        "slug": "blusa-mari",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Andréia",
        "codigoFornecedor": "01375",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-andreia.png",
        "identityKey": "codigo:01375",
        "slug": "blusa-andreia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Lucilene",
        "codigoFornecedor": "01252",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-lucilene.png",
        "identityKey": "codigo:01252",
        "slug": "blusa-lucilene",
        "blackFriday": false,
        "variacoes": [{"id":"v-1b3f2dc27270b3f2","nome":"Variação 1","imagem":"assets/imagens/produtos/blusa-lucilene.png","tamanhos":["P","M","G"],"codigoFornecedor":"01252","precoRegular":151.81,"sourceIdentity":"ocorrencia:h.4fdcdde6413a16c1_42:produto:1"},{"id":"v-6f0ea9e43aa117e9","nome":"Variação 2","imagem":"assets/imagens/produtos/blusa-lucilene-variacao-2-99fa9fedcd88.jpg","tamanhos":["P","M","G"],"codigoFornecedor":"01252","precoRegular":151.81,"sourceIdentity":"ocorrencia:h.2bfe404760e0b808_36:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Clara",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-clara.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Clara\",\"assets/imagens/produtos/blusa-clara.png\"]",
        "slug": "blusa-clara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Solange",
        "codigoFornecedor": "01272",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-solange.png",
        "identityKey": "codigo:01272",
        "slug": "blusa-solange",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Blusa Bella",
        "codigoFornecedor": "00424",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-bella.png",
        "identityKey": "codigo:00424",
        "slug": "blusa-bella",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Fabiana",
        "codigoFornecedor": "00699",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-fabiana.png",
        "identityKey": "codigo:00699",
        "slug": "blusa-fabiana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Alanis",
        "codigoFornecedor": "01233",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 142.31,
        "precoBlackFriday": null,
        "tamanhos": ["P"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-alanis.png",
        "identityKey": "codigo:01233",
        "slug": "blusa-alanis",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Iolanda Plus Size",
        "codigoFornecedor": "01047",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-iolanda-plus-size.png",
        "identityKey": "codigo:01047",
        "slug": "blusa-iolanda-plus-size",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-a75cca758332d918",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blusa-iolanda-plus-size.png",
                "tamanhos": [
                    "48",
                    "50",
                    "52",
                    "54"
                ],
                "codigoFornecedor": "01047",
                "precoRegular": 151.81,
                "sourceIdentity": "ocorrencia:h.600a5c2c788fd3a9_30:produto:1"
            },
            {
                "id": "v-643dd6280f6da1f4",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blusa-iolanda-plus-size-variacao-2-e6c13adf6843.png",
                "tamanhos": [
                    "48",
                    "50",
                    "52",
                    "54"
                ],
                "codigoFornecedor": "01047",
                "precoRegular": 151.81,
                "sourceIdentity": "ocorrencia:h.600a5c2c788fd3a9_28:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Rosana",
        "codigoFornecedor": "01028",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-rosana.png",
        "identityKey": "codigo:01028",
        "slug": "blusa-rosana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Jane",
        "codigoFornecedor": "01376",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-jane.png",
        "identityKey": "codigo:01376",
        "slug": "blusa-jane",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Blusa Elisa",
        "codigoFornecedor": "01277",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "Com Detalhe e Amarração na Gola Tecido Crepe",
        "imagem": "assets/imagens/produtos/blusa-elisa.jpg",
        "identityKey": "codigo:01277",
        "slug": "blusa-elisa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Cibele",
        "codigoFornecedor": "01316",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-cibele.png",
        "identityKey": "codigo:01316",
        "slug": "blusa-cibele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Ingrid",
        "codigoFornecedor": "01213",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-ingrid.png",
        "identityKey": "codigo:01213",
        "slug": "blusa-ingrid",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Priscila",
        "codigoFornecedor": "01279",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": ["G"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-priscila.png",
        "identityKey": "codigo:01279",
        "slug": "blusa-priscila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Edna",
        "codigoFornecedor": "01261",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-edna.png",
        "identityKey": "codigo:01261",
        "slug": "blusa-edna",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Pamela",
        "codigoFornecedor": "01297",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-pamela.png",
        "identityKey": "codigo:01297",
        "slug": "blusa-pamela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Leona",
        "codigoFornecedor": "01292",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 142.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-leona.png",
        "identityKey": "codigo:01292",
        "slug": "blusa-leona",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Carolina",
        "codigoFornecedor": "01232",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-carolina.png",
        "identityKey": "codigo:01232",
        "slug": "blusa-carolina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Thalita",
        "codigoFornecedor": "00729",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-thalita.png",
        "identityKey": "codigo:00729",
        "slug": "blusa-thalita",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Rafaela",
        "codigoFornecedor": "00994",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-rafaela.png",
        "identityKey": "codigo:00994",
        "slug": "blusa-rafaela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Daniele",
        "codigoFornecedor": "00913",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-daniele.png",
        "identityKey": "codigo:00913",
        "slug": "blusa-daniele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Jasmim",
        "codigoFornecedor": "00909",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 132.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-jasmim.png",
        "identityKey": "codigo:00909",
        "slug": "blusa-jasmim",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Camily",
        "codigoFornecedor": "00866",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-camily.png",
        "identityKey": "codigo:00866",
        "slug": "blusa-camily",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Marê",
        "codigoFornecedor": "00707",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-mare.png",
        "identityKey": "codigo:00707",
        "slug": "blusa-mare",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Betina",
        "codigoFornecedor": "00675",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-betina.png",
        "identityKey": "codigo:00675",
        "slug": "blusa-betina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Marléia",
        "codigoFornecedor": "01399",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-marleia.jpg",
        "identityKey": "codigo:01399",
        "slug": "blusa-marleia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Isa",
        "codigoFornecedor": "01118",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-isa.jpg",
        "identityKey": "codigo:01118",
        "slug": "blusa-isa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Otília",
        "codigoFornecedor": "00046",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-otilia.jpg",
        "identityKey": "codigo:00046",
        "slug": "blusa-otilia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Nayane",
        "codigoFornecedor": "00388",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-nayane.jpg",
        "identityKey": "codigo:00388",
        "slug": "blusa-nayane",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Paula",
        "codigoFornecedor": "01369",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blusa-paula.jpg",
        "identityKey": "codigo:01369",
        "slug": "blusa-paula",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Paula",
        "codigoFornecedor": "00697",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-paula.png",
        "identityKey": "codigo:00697",
        "slug": "saia-paula",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Telma",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-telma.png",
        "identityKey": "produto:[\"Saias\",\"Saia Telma\",\"assets/imagens/produtos/saia-telma.png\"]",
        "slug": "saia-telma",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Andréia",
        "codigoFornecedor": "01234",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-andreia.png",
        "identityKey": "codigo:01234",
        "slug": "saia-andreia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ema",
        "codigoFornecedor": "01188",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-ema.png",
        "identityKey": "codigo:01188",
        "slug": "saia-ema",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Bela",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["PP","GG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-bela.png",
        "identityKey": "produto:[\"Saias\",\"Saia Bela\",\"assets/imagens/produtos/saia-bela.png\"]",
        "slug": "saia-bela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Melissa",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-melissa.png",
        "identityKey": "produto:[\"Saias\",\"Saia Melissa\",\"assets/imagens/produtos/saia-melissa.png\"]",
        "slug": "saia-melissa",
        "blackFriday": false,
        "variacoes": [{"id":"v-2285689d21098309","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-melissa.png","tamanhos":["PP","P","M"],"codigoFornecedor":null,"precoRegular":null,"sourceIdentity":"ocorrencia:h.6972460718ec0558_26:produto:2","descricao":"Acompanha cinto / Bolsos / zíper na lateral. Tecido Crepe Alfaiataria","entregaRapida":false},{"id":"v-e8684ada89b259c1","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-melissa-variacao-2-eef97665f4b8.jpg","tamanhos":["PP","P","M","G"],"codigoFornecedor":null,"precoRegular":262.01,"sourceIdentity":"ocorrencia:h.19fe7ed510d069c2_15:produto:2","descricao":"godê, com bolso e detalhe em lapela. Acompanha cinto. Tecido: Alfaiataria estampada em xadrez","entregaRapida":false}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Samara",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-samara.png",
        "identityKey": "produto:[\"Saias\",\"Saia Samara\",\"assets/imagens/produtos/saia-samara.png\"]",
        "slug": "saia-samara",
        "blackFriday": false,
        "variacoes": [{"id":"v-f9a6622ab7872a8a","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-samara.png","tamanhos":["M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.19fe7ed510d069c2_5:produto:2"},{"id":"v-0bfcfb2e8798d50d","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-samara-variacao-2-a02b848f1a72.jpg","tamanhos":["EXG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.5fc08cc4faa53d1_5:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Graciela",
        "codigoFornecedor": "01301",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-graciela.png",
        "identityKey": "codigo:01301",
        "slug": "saia-graciela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Rosane Plus Size",
        "codigoFornecedor": "00840",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 155.61,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-rosane-plus-size.png",
        "identityKey": "codigo:00840",
        "slug": "saia-rosane-plus-size",
        "blackFriday": false,
        "variacoes": [{"id":"v-90700840240aefa5","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-rosane-plus-size.png","tamanhos":["48","50","52","54"],"codigoFornecedor":"00840","precoRegular":155.61,"sourceIdentity":"ocorrencia:h.16a47160161ec21f_43:produto:2"},{"id":"v-5ff272cce219b881","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-rosane-plus-size-variacao-2-898ac23fe8d8.png","tamanhos":["48","50","52","54"],"codigoFornecedor":"00840","precoRegular":155.61,"sourceIdentity":"ocorrencia:h.16a47160161ec21f_53:produto:2"},{"id":"v-7a0cdefd5ca3de0b","nome":"Variação 3","imagem":"assets/imagens/produtos/saia-rosane-plus-size-variacao-3-182563d08047.png","tamanhos":["48","50","52","54"],"codigoFornecedor":"00840","precoRegular":155.61,"sourceIdentity":"ocorrencia:h.600a5c2c788fd3a9_30:produto:2"},{"id":"v-9bbf22f4e8466361","nome":"Variação 4","imagem":"assets/imagens/produtos/saia-rosane-plus-size-variacao-4-37f2b85fa286.png","tamanhos":["48","50","52","54"],"codigoFornecedor":"00840","precoRegular":155.61,"sourceIdentity":"ocorrencia:h.6ac97162d1fb31bb_31:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Karen",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["M","G","GG","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-karen.png",
        "identityKey": "produto:[\"Saias\",\"Saia Karen\",\"assets/imagens/produtos/saia-karen.png\"]",
        "slug": "saia-karen",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Luciana",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["P"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-luciana.png",
        "identityKey": "produto:[\"Saias\",\"Saia Luciana\",\"assets/imagens/produtos/saia-luciana.png\"]",
        "slug": "saia-luciana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Yamares",
        "codigoFornecedor": "01155",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-yamares.jpg",
        "identityKey": "codigo:01155",
        "slug": "saia-yamares",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Zelda",
        "codigoFornecedor": "00483",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-zelda.jpg",
        "identityKey": "codigo:00483",
        "slug": "saia-zelda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Amanda",
        "codigoFornecedor": "01052",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 180.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-amanda.jpg",
        "identityKey": "codigo:01052",
        "slug": "saia-amanda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Kelly",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-kelly.png",
        "identityKey": "produto:[\"Saias\",\"Saia Kelly\",\"assets/imagens/produtos/saia-kelly.png\"]",
        "slug": "saia-kelly",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sueli",
        "codigoFornecedor": "01180",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-sueli.png",
        "identityKey": "codigo:01180",
        "slug": "saia-sueli",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Saia Alessandra",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "Com zíper Tecido renda",
        "imagem": "assets/imagens/produtos/saia-alessandra.png",
        "identityKey": "produto:[\"Saias\",\"Saia Alessandra\",\"assets/imagens/produtos/saia-alessandra.png\"]",
        "slug": "saia-alessandra",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Katy",
        "codigoFornecedor": "01396",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 180.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-katy.png",
        "identityKey": "codigo:01396",
        "slug": "saia-katy",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Jéssica",
        "codigoFornecedor": "00990",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-jessica.png",
        "identityKey": "codigo:00990",
        "slug": "saia-jessica",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Marjorie",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 322.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-marjorie.png",
        "identityKey": "produto:[\"Saias\",\"Saia Marjorie\",\"assets/imagens/produtos/saia-marjorie.png\"]",
        "slug": "saia-marjorie",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Larissa",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-larissa.png",
        "identityKey": "produto:[\"Saias\",\"Saia Larissa\",\"assets/imagens/produtos/saia-larissa.png\"]",
        "slug": "saia-larissa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ester",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-ester.png",
        "identityKey": "produto:[\"Saias\",\"Saia Ester\",\"assets/imagens/produtos/saia-ester.png\"]",
        "slug": "saia-ester",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Nataly",
        "codigoFornecedor": "00168",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 138.51,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-nataly.jpg",
        "identityKey": "codigo:00168",
        "slug": "saia-nataly",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Yasmim",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-yasmim.png",
        "identityKey": "produto:[\"Saias\",\"Saia Yasmim\",\"assets/imagens/produtos/saia-yasmim.png\"]",
        "slug": "saia-yasmim",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Gabriele",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-gabriele.png",
        "identityKey": "produto:[\"Saias\",\"Saia Gabriele\",\"assets/imagens/produtos/saia-gabriele.png\"]",
        "slug": "saia-gabriele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Tamires",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["M"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-tamires.png",
        "identityKey": "produto:[\"Saias\",\"Saia Tamires\",\"assets/imagens/produtos/saia-tamires.png\"]",
        "slug": "saia-tamires",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Nancy",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-nancy.png",
        "identityKey": "produto:[\"Saias\",\"Saia Nancy\",\"assets/imagens/produtos/saia-nancy.png\"]",
        "slug": "saia-nancy",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Nathalia",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-nathalia.jpg",
        "identityKey": "produto:[\"Saias\",\"Saia Nathalia\",\"assets/imagens/produtos/saia-nathalia.jpg\"]",
        "slug": "saia-nathalia",
        "blackFriday": false,
        "variacoes": [{"id":"v-1466ef7a28ddb3b1","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-nathalia.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":208.81,"sourceIdentity":"ocorrencia:h.4139a2e270b3517b_5:produto:1"},{"id":"v-8fa2690d583af90b","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-nathalia-variacao-2-b0ee0110d476.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":208.81,"sourceIdentity":"ocorrencia:h.427110863c0bb3c0_47:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Thalia",
        "codigoFornecedor": "01454",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-thalia.png",
        "identityKey": "codigo:01454",
        "slug": "saia-thalia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Claudia",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-claudia.png",
        "identityKey": "produto:[\"Saias\",\"Saia Claudia\",\"assets/imagens/produtos/saia-claudia.png\"]",
        "slug": "saia-claudia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Cibele",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-cibele.png",
        "identityKey": "produto:[\"Saias\",\"Saia Cibele\",\"assets/imagens/produtos/saia-cibele.png\"]",
        "slug": "saia-cibele",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Eliete",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-eliete.png",
        "identityKey": "produto:[\"Saias\",\"Saia Eliete\",\"assets/imagens/produtos/saia-eliete.png\"]",
        "slug": "saia-eliete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Camila",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-camila.png",
        "identityKey": "produto:[\"Saias\",\"Saia Camila\",\"assets/imagens/produtos/saia-camila.png\"]",
        "slug": "saia-camila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Pamela",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-pamela.png",
        "identityKey": "produto:[\"Saias\",\"Saia Pamela\",\"assets/imagens/produtos/saia-pamela.png\"]",
        "slug": "saia-pamela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Clara",
        "codigoFornecedor": "00754",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-clara.png",
        "identityKey": "codigo:00754",
        "slug": "saia-clara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Perla",
        "codigoFornecedor": "01082",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-perla.png",
        "identityKey": "codigo:01082",
        "slug": "saia-perla",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Vilma",
        "codigoFornecedor": "00696",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-vilma.png",
        "identityKey": "codigo:00696",
        "slug": "saia-vilma",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Eliz",
        "codigoFornecedor": "01378",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": ["GG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-eliz.png",
        "identityKey": "codigo:01378",
        "slug": "saia-eliz",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Valentina",
        "codigoFornecedor": "01348",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-valentina.png",
        "identityKey": "codigo:01348",
        "slug": "saia-valentina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Celeste",
        "codigoFornecedor": "01339",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-celeste.png",
        "identityKey": "codigo:01339",
        "slug": "saia-celeste",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Breda",
        "codigoFornecedor": "01136",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-breda.png",
        "identityKey": "codigo:01136",
        "slug": "saia-breda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ruth",
        "codigoFornecedor": "01230",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-ruth.png",
        "identityKey": "codigo:01230",
        "slug": "saia-ruth",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Gildete",
        "codigoFornecedor": "00450",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-gildete.png",
        "identityKey": "codigo:00450",
        "slug": "saia-gildete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ayla",
        "codigoFornecedor": "00797",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-ayla.png",
        "identityKey": "codigo:00797",
        "slug": "saia-ayla",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Saia Patrícia",
        "codigoFornecedor": "00872",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-patricia.png",
        "identityKey": "codigo:00872",
        "slug": "saia-patricia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Jamily",
        "codigoFornecedor": "00926",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": ["EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-jamily.png",
        "identityKey": "codigo:00926",
        "slug": "saia-jamily",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Marieta",
        "codigoFornecedor": "01112",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-marieta.jpg",
        "identityKey": "codigo:01112",
        "slug": "saia-marieta",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Meire",
        "codigoFornecedor": "00137",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 138.51,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-meire.jpg",
        "identityKey": "codigo:00137",
        "slug": "saia-meire",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Jussara",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-jussara.jpg",
        "identityKey": "produto:[\"Saias\",\"Saia Jussara\",\"assets/imagens/produtos/saia-jussara.jpg\"]",
        "slug": "saia-jussara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Reder",
        "codigoFornecedor": "01310",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": ["G","GG","EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-reder.jpg",
        "identityKey": "codigo:01310",
        "slug": "saia-reder",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Carla",
        "codigoFornecedor": "00154",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/saia-carla.jpg",
        "identityKey": "codigo:00154",
        "slug": "saia-carla",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Talita",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-talita.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Talita\",\"assets/imagens/produtos/conjunto-talita.jpg\"]",
        "slug": "conjunto-talita",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Yara",
        "codigoFornecedor": "01409",
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 284.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-yara.jpg",
        "identityKey": "codigo:01409",
        "slug": "conjunto-yara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Eny",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-eny.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Eny\",\"assets/imagens/produtos/conjunto-eny.jpg\"]",
        "slug": "conjunto-eny",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Marina",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 284.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-marina.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Marina\",\"assets/imagens/produtos/conjunto-marina.jpg\"]",
        "slug": "conjunto-marina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Cecilia",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-cecilia.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Cecilia\",\"assets/imagens/produtos/conjunto-cecilia.jpg\"]",
        "slug": "conjunto-cecilia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Tamy",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 315.21,
        "precoBlackFriday": null,
        "tamanhos": [
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-tamy.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Tamy\",\"assets/imagens/produtos/conjunto-tamy.jpg\"]",
        "slug": "conjunto-tamy",
        "variantGroup": "visual-6bc211b24ccbac8a",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-a50dae65f25f773a",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/conjunto-tamy.jpg",
                "tamanhos": [
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 315.21,
                "sourceIdentity": "ocorrencia:h.49a7e919bb8771be_15:produto:1"
            },
            {
                "id": "v-deeb75842a6561a8",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/conjunto-tamy-45d1fb5857f2.jpg",
                "tamanhos": [
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 315.21,
                "sourceIdentity": "ocorrencia:h.7d6ac199d31f5e08_56:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Mayara",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-mayara.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Mayara\",\"assets/imagens/produtos/conjunto-mayara.jpg\"]",
        "slug": "conjunto-mayara",
        "variantGroup": "visual-740f15548e9d123d",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Dandara",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-dandara.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Dandara\",\"assets/imagens/produtos/conjunto-dandara.jpg\"]",
        "slug": "conjunto-dandara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Katharina",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 471.01,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-katharina.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Katharina\",\"assets/imagens/produtos/conjunto-katharina.jpg\"]",
        "slug": "conjunto-katharina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Conjunto Olivia",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 493.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "descricao": "Botões funcionais / Detalhes de tweed /com zíper Tecido Malha Paris",
        "imagem": "assets/imagens/produtos/conjunto-olivia.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Olivia\",\"assets/imagens/produtos/conjunto-olivia.jpg\"]",
        "slug": "conjunto-olivia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Ludmila",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-ludmila.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Ludmila\",\"assets/imagens/produtos/conjunto-ludmila.jpg\"]",
        "slug": "conjunto-ludmila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Magnolia",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-magnolia.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Magnolia\",\"assets/imagens/produtos/conjunto-magnolia.jpg\"]",
        "slug": "conjunto-magnolia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Dione",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 512.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-dione.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Dione\",\"assets/imagens/produtos/conjunto-dione.jpg\"]",
        "slug": "conjunto-dione",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Pamela",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 512.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-pamela.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Pamela\",\"assets/imagens/produtos/conjunto-pamela.jpg\"]",
        "slug": "conjunto-pamela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Lena",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-lena.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Lena\",\"assets/imagens/produtos/conjunto-lena.jpg\"]",
        "slug": "conjunto-lena",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Tiffany",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-tiffany.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Tiffany\",\"assets/imagens/produtos/conjunto-tiffany.jpg\"]",
        "slug": "conjunto-tiffany",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Emma",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 569.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-emma.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Emma\",\"assets/imagens/produtos/conjunto-emma.jpg\"]",
        "slug": "conjunto-emma",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Shirley",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-shirley.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Shirley\",\"assets/imagens/produtos/conjunto-shirley.jpg\"]",
        "slug": "conjunto-shirley",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Laura",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 550.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-laura.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Laura\",\"assets/imagens/produtos/conjunto-laura.jpg\"]",
        "slug": "conjunto-laura",
        "variantGroup": "visual-99950960cfe6f397",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Alanes",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 512.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-alanes.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Alanes\",\"assets/imagens/produtos/conjunto-alanes.jpg\"]",
        "slug": "conjunto-alanes",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Charlotte",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-charlotte.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Charlotte\",\"assets/imagens/produtos/conjunto-charlotte.jpg\"]",
        "slug": "conjunto-charlotte",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Clara",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-clara.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Clara\",\"assets/imagens/produtos/conjunto-clara.jpg\"]",
        "slug": "conjunto-clara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Jeh",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 512.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-jeh.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Jeh\",\"assets/imagens/produtos/conjunto-jeh.jpg\"]",
        "slug": "conjunto-jeh",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Rafaela",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 512.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-rafaela.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Rafaela\",\"assets/imagens/produtos/conjunto-rafaela.jpg\"]",
        "slug": "conjunto-rafaela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Edite",
        "codigoFornecedor": "01144",
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-edite.jpg",
        "identityKey": "codigo:01144",
        "slug": "conjunto-edite",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Ariane",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": ["EXG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-ariane.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Ariane\",\"assets/imagens/produtos/conjunto-ariane.jpg\"]",
        "slug": "conjunto-ariane",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Evilyn",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-evilyn.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Evilyn\",\"assets/imagens/produtos/conjunto-evilyn.jpg\"]",
        "slug": "conjunto-evilyn",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Nataly",
        "codigoFornecedor": "01267",
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-nataly.png",
        "identityKey": "codigo:01267",
        "slug": "conjunto-nataly",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Lidia",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-lidia.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Lidia\",\"assets/imagens/produtos/conjunto-lidia.jpg\"]",
        "slug": "conjunto-lidia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Mariah",
        "codigoFornecedor": "01392",
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-mariah.jpg",
        "identityKey": "codigo:01392",
        "slug": "conjunto-mariah",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Isabela",
        "codigoFornecedor": "01401",
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-isabela.jpg",
        "identityKey": "codigo:01401",
        "slug": "conjunto-isabela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Larissa",
        "codigoFornecedor": "01295",
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/conjunto-larissa.jpg",
        "identityKey": "codigo:01295",
        "slug": "conjunto-larissa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Maisa",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","G","GG"],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/camisa-maisa.png",
        "blackFriday": false,
        "identityKey": "produto:[\"Camisas\",\"Camisa Maisa\",\"assets/imagens/produtos/camisa-maisa.png\"]",
        "slug": "camisa-maisa"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Eugenia",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 265.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/camisa-eugenia.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Eugenia\",\"assets/imagens/produtos/camisa-eugenia.png\"]",
        "slug": "camisa-eugenia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Beatriz",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/camisa-beatriz.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Beatriz\",\"assets/imagens/produtos/camisa-beatriz.png\"]",
        "slug": "camisa-beatriz",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Jaqueline",
        "codigoFornecedor": "01400",
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/camisa-jaqueline.png",
        "identityKey": "codigo:01400",
        "slug": "camisa-jaqueline",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Relga",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/camisa-relga.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Relga\",\"assets/imagens/produtos/camisa-relga.png\"]",
        "slug": "camisa-relga",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blazer Helena",
        "codigoFornecedor": null,
        "categoria": "Blazers",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "50"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/blazer-helena.png",
        "identityKey": "produto:[\"Blazers\",\"Blazer Helena\",\"assets/imagens/produtos/blazer-helena.png\"]",
        "slug": "blazer-helena",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Chemise Beth",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/chemise-beth.jpg",
        "identityKey": "produto:[\"Outros\",\"Chemise Beth\",\"assets/imagens/produtos/chemise-beth.jpg\"]",
        "slug": "chemise-beth",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-ef9652823d638235",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/chemise-beth.jpg",
                "tamanhos": [
                    "P",
                    "M"
                ],
                "codigoFornecedor": null,
                "precoRegular": 436.81,
                "sourceIdentity": "ocorrencia:h.7d6ac199d31f5e08_45:produto:1"
            },
            {
                "id": "v-179299d62bfd1bd7",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/chemise-beth-variacao-2-05e74ef7911a.jpg",
                "tamanhos": [
                    "P"
                ],
                "codigoFornecedor": null,
                "precoRegular": 436.81,
                "sourceIdentity": "ocorrencia:h.3d6998c265be4cc9_66:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Salopete com blusa Luiza",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/salopete-com-blusa-luiza.jpg",
        "identityKey": "produto:[\"Outros\",\"Salopete com blusa Luiza\",\"assets/imagens/produtos/salopete-com-blusa-luiza.jpg\"]",
        "slug": "salopete-com-blusa-luiza",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Sobretudo Tamires",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 664.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/sobretudo-tamires.jpg",
        "identityKey": "produto:[\"Outros\",\"Sobretudo Tamires\",\"assets/imagens/produtos/sobretudo-tamires.jpg\"]",
        "slug": "sobretudo-tamires",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Sobretudo Michelle",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 626.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/sobretudo-michelle.jpg",
        "identityKey": "produto:[\"Outros\",\"Sobretudo Michelle\",\"assets/imagens/produtos/sobretudo-michelle.jpg\"]",
        "slug": "sobretudo-michelle",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Casaquinho Iolanda",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 322.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/casaquinho-iolanda.png",
        "identityKey": "produto:[\"Outros\",\"Casaquinho Iolanda\",\"assets/imagens/produtos/casaquinho-iolanda.png\"]",
        "slug": "casaquinho-iolanda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Trijunto Julia",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 626.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/trijunto-julia.jpg",
        "identityKey": "produto:[\"Outros\",\"Trijunto Julia\",\"assets/imagens/produtos/trijunto-julia.jpg\"]",
        "slug": "trijunto-julia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "T-Shirt Sara",
        "codigoFornecedor": "00612",
        "categoria": "Outros",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "imagem": "assets/imagens/produtos/t-shirt-sara.jpg",
        "identityKey": "codigo:00612",
        "slug": "t-shirt-sara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Rute",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 0,
        "imagem": "assets/imagens/produtos/vestido-rute.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Rute\",\"assets/imagens/produtos/vestido-rute.jpg\"]",
        "slug": "vestido-rute"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Betania",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 9,
        "imagem": "assets/imagens/produtos/blusa-betania.png",
        "descricao": "Com 1 botão atrás funcional. Tecido crepe pele de pêssego",
        "identityKey": "produto:[\"Blusas\",\"Blusa Betania\",\"assets/imagens/produtos/blusa-betania.png\"]",
        "slug": "blusa-betania",
        "variacoes": [{"id":"v-7dddb1cb866d6614","nome":"Variação 1","imagem":"assets/imagens/produtos/blusa-betania.png","tamanhos":["PP","P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":151.81,"sourceIdentity":"ocorrencia:h.460e66e62eb61fb7_10:produto:1"},{"id":"v-b105419f3c90b3ba","nome":"Variação 2","imagem":"assets/imagens/produtos/blusa-betania-variacao-2-a9ed24cb7172.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":151.81,"sourceIdentity":"ocorrencia:h.460e66e62eb61fb7_78:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Betania",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 2,
        "imagem": "assets/imagens/produtos/saia-betania.png",
        "identityKey": "produto:[\"Saias\",\"Saia Betania\",\"assets/imagens/produtos/saia-betania.png\"]",
        "slug": "saia-betania"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Louise",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 3,
        "imagem": "assets/imagens/produtos/vestido-louise.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Louise\",\"assets/imagens/produtos/vestido-louise.jpg\"]",
        "slug": "vestido-louise",
        "variacoes": [{"id":"v-efb57903426ab333","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-louise.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":417.81,"sourceIdentity":"ocorrencia:h.460e66e62eb61fb7_15:produto:1"},{"id":"v-3162eef33692b0ca","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-louise-variacao-2-74bd1d9bd762.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":417.81,"sourceIdentity":"ocorrencia:h.460e66e62eb61fb7_76:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Helena",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 4,
        "imagem": "assets/imagens/produtos/vestido-helena.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Helena\",\"assets/imagens/produtos/vestido-helena.jpg\"]",
        "slug": "vestido-helena"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Body Tamires",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 5,
        "imagem": "assets/imagens/produtos/body-tamires.png",
        "identityKey": "produto:[\"Outros\",\"Body Tamires\",\"assets/imagens/produtos/body-tamires.png\"]",
        "slug": "body-tamires",
        "variacoes": [
            {
                "id": "v-ef26c47ddf7a520c",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/body-tamires.png",
                "tamanhos": [
                    "P",
                    "M",
                    "G"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.79358655ed1a008b_47:produto:1"
            },
            {
                "id": "v-29d274292d381721",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/body-tamires-variacao-2-562b13b12491.png",
                "tamanhos": [
                    "P",
                    "M",
                    "G"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.28b07ebc71d9f433_21:produto:1"
            },
            {
                "id": "v-cdefc80631cf3868",
                "nome": "Variação 3",
                "imagem": "assets/imagens/produtos/body-tamires-variacao-3-3c4afdde83ad.png",
                "tamanhos": [
                    "P",
                    "M"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.60e7b4bebfbf5f64_6:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sonia",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 284.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 6,
        "imagem": "assets/imagens/produtos/saia-sonia.png",
        "identityKey": "produto:[\"Saias\",\"Saia Sonia\",\"assets/imagens/produtos/saia-sonia.png\"]",
        "slug": "saia-sonia"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Valentina",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 7,
        "imagem": "assets/imagens/produtos/vestido-valentina.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Valentina\",\"assets/imagens/produtos/vestido-valentina.jpg\"]",
        "slug": "vestido-valentina"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cassandra",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","GG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 8,
        "imagem": "assets/imagens/produtos/vestido-cassandra.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Cassandra\",\"assets/imagens/produtos/vestido-cassandra.jpg\"]",
        "slug": "vestido-cassandra"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Cibele",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 9,
        "imagem": "assets/imagens/produtos/conjunto-cibele.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Cibele\",\"assets/imagens/produtos/conjunto-cibele.jpg\"]",
        "slug": "conjunto-cibele"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Telma",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 10,
        "imagem": "assets/imagens/produtos/conjunto-telma.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Telma\",\"assets/imagens/produtos/conjunto-telma.jpg\"]",
        "slug": "conjunto-telma"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Mayara",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","G","GG","EXG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 11,
        "imagem": "assets/imagens/produtos/saia-mayara.png",
        "identityKey": "produto:[\"Saias\",\"Saia Mayara\",\"assets/imagens/produtos/saia-mayara.png\"]",
        "slug": "saia-mayara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Marlene",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 12,
        "imagem": "assets/imagens/produtos/vestido-marlene.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Marlene\",\"assets/imagens/produtos/vestido-marlene.jpg\"]",
        "slug": "vestido-marlene",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cintia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 13,
        "imagem": "assets/imagens/produtos/vestido-cintia.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Cintia\",\"assets/imagens/produtos/vestido-cintia.jpg\"]",
        "slug": "vestido-cintia",
        "blackFriday": false,
        "variacoes": [{"id":"v-eae694dce9154ef0","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-cintia.jpg","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":417.81,"sourceIdentity":"ocorrencia:h.411cf8045b8521ee_10:produto:1"},{"id":"v-f62cb061ad4385f8","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-cintia-variacao-2-b549cd9627ff.jpg","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":417.81,"sourceIdentity":"ocorrencia:h.530c0cfc4d4aee2b_58:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mel",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","GG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 14,
        "imagem": "assets/imagens/produtos/vestido-mel.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Mel\",\"assets/imagens/produtos/vestido-mel.png\"]",
        "slug": "vestido-mel",
        "blackFriday": false,
        "variacoes": [{"id":"v-addb782e9e271fba","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-mel.png","tamanhos":["M","GG"],"codigoFornecedor":null,"precoRegular":360.81,"sourceIdentity":"ocorrencia:h.28b07ebc71d9f433_10:produto:1"},{"id":"v-6a475d8900a2cf2f","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-mel-variacao-2-7c0bf303a44e.png","tamanhos":["M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":360.81,"sourceIdentity":"ocorrencia:h.79358655ed1a008b_37:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Dara",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M","GG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 15,
        "imagem": "assets/imagens/produtos/vestido-dara.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Dara\",\"assets/imagens/produtos/vestido-dara.png\"]",
        "slug": "vestido-dara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Camilly",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M","G"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 16,
        "imagem": "assets/imagens/produtos/vestido-camilly.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Camilly\",\"assets/imagens/produtos/vestido-camilly.png\"]",
        "slug": "vestido-camilly",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Carlota",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 17,
        "imagem": "assets/imagens/produtos/conjunto-carlota.png",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Carlota\",\"assets/imagens/produtos/conjunto-carlota.png\"]",
        "slug": "conjunto-carlota",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Laisa",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 18,
        "imagem": "assets/imagens/produtos/blusa-laisa.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Laisa\",\"assets/imagens/produtos/blusa-laisa.png\"]",
        "slug": "blusa-laisa",
        "blackFriday": false,
        "variacoes": [{"id":"v-0dfef738cd0d01a9","nome":"Variação 1","imagem":"assets/imagens/produtos/blusa-laisa.png","tamanhos":["P","M","GG","EXG"],"codigoFornecedor":null,"precoRegular":170.81,"sourceIdentity":"ocorrencia:h.79358655ed1a008b_74:produto:1"},{"id":"v-8b7c10ea6ee03151","nome":"Variação 2","imagem":"assets/imagens/produtos/blusa-laisa-variacao-2-c9b4375f910c.png","tamanhos":["P","M","EXG"],"codigoFornecedor":null,"precoRegular":170.81,"sourceIdentity":"ocorrencia:h.79358655ed1a008b_5:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sara",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 19,
        "imagem": "assets/imagens/produtos/saia-sara.png",
        "identityKey": "produto:[\"Saias\",\"Saia Sara\",\"assets/imagens/produtos/saia-sara.png\"]",
        "slug": "saia-sara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Zaila",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 322.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 20,
        "imagem": "assets/imagens/produtos/vestido-zaila.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Zaila\",\"assets/imagens/produtos/vestido-zaila.png\"]",
        "slug": "vestido-zaila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Flor",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 21,
        "imagem": "assets/imagens/produtos/blusa-flor.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Flor\",\"assets/imagens/produtos/blusa-flor.png\"]",
        "slug": "blusa-flor",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Flor",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 22,
        "imagem": "assets/imagens/produtos/saia-flor.png",
        "identityKey": "produto:[\"Saias\",\"Saia Flor\",\"assets/imagens/produtos/saia-flor.png\"]",
        "slug": "saia-flor",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ligia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 23,
        "imagem": "assets/imagens/produtos/vestido-ligia.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Ligia\",\"assets/imagens/produtos/vestido-ligia.png\"]",
        "slug": "vestido-ligia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Serena",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 24,
        "imagem": "assets/imagens/produtos/saia-serena.png",
        "identityKey": "produto:[\"Saias\",\"Saia Serena\",\"assets/imagens/produtos/saia-serena.png\"]",
        "slug": "saia-serena",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Petra",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 322.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 25,
        "imagem": "assets/imagens/produtos/conjunto-petra.png",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Petra\",\"assets/imagens/produtos/conjunto-petra.png\"]",
        "slug": "conjunto-petra",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Dayane",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 26,
        "imagem": "assets/imagens/produtos/vestido-dayane.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Dayane\",\"assets/imagens/produtos/vestido-dayane.jpg\"]",
        "slug": "vestido-dayane",
        "blackFriday": false,
        "variacoes": [{"id":"v-80f3c792e945709c","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-dayane.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":398.81,"sourceIdentity":"ocorrencia:h.740b5ab1a7370e0a_95:produto:1"},{"id":"v-78c1bdd68111a77b","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-dayane-variacao-2-76149aaeed4c.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":398.81,"sourceIdentity":"ocorrencia:h.740b5ab1a7370e0a_69:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Liz",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 372.21,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 27,
        "imagem": "assets/imagens/produtos/vestido-liz.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Liz\",\"assets/imagens/produtos/vestido-liz.jpg\"]",
        "slug": "vestido-liz",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Matilde",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 28,
        "imagem": "assets/imagens/produtos/vestido-matilde.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Matilde\",\"assets/imagens/produtos/vestido-matilde.jpg\"]",
        "slug": "vestido-matilde",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Nubia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","EXG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 29,
        "imagem": "assets/imagens/produtos/blusa-nubia.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Nubia\",\"assets/imagens/produtos/blusa-nubia.png\"]",
        "slug": "blusa-nubia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Raica",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 30,
        "imagem": "assets/imagens/produtos/vestido-raica.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Raica\",\"assets/imagens/produtos/vestido-raica.jpg\"]",
        "slug": "vestido-raica",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Dolores",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","GG","EXG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 31,
        "imagem": "assets/imagens/produtos/camisa-dolores.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Dolores\",\"assets/imagens/produtos/camisa-dolores.png\"]",
        "slug": "camisa-dolores",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Angela",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 14,
        "imagem": "assets/imagens/produtos/saia-angela.png",
        "blackFriday": false,
        "descricao": "Com zíper. Com cinto. Tecido alfaiataria",
        "identityKey": "produto:[\"Saias\",\"Saia Angela\",\"assets/imagens/produtos/saia-angela.png\"]",
        "slug": "saia-angela",
        "variacoes": [{"id":"v-170d6f5b5a640530","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-angela.png","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.740b5ab1a7370e0a_63:produto:2"},{"id":"v-2680c10ce5356801","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-angela-variacao-2-a37a9207d0c3.jpg","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.460e66e62eb61fb7_82:produto:2"},{"id":"v-c4698ee2528b1904","nome":"Variação 3","imagem":"assets/imagens/produtos/saia-angela-variacao-3-ca7bab013972.jpg","tamanhos":["PP","P"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.5b2b300aeff19fd9_68:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Iris",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 410.21,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 33,
        "imagem": "assets/imagens/produtos/vestido-iris.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Iris\",\"assets/imagens/produtos/vestido-iris.jpg\"]",
        "slug": "vestido-iris",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Iza",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","GG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 34,
        "imagem": "assets/imagens/produtos/vestido-iza.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Iza\",\"assets/imagens/produtos/vestido-iza.jpg\"]",
        "slug": "vestido-iza",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Catarina",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 35,
        "imagem": "assets/imagens/produtos/vestido-catarina.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Catarina\",\"assets/imagens/produtos/vestido-catarina.jpg\"]",
        "slug": "vestido-catarina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Zenilda",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 36,
        "imagem": "assets/imagens/produtos/vestido-zenilda.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Zenilda\",\"assets/imagens/produtos/vestido-zenilda.jpg\"]",
        "slug": "vestido-zenilda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Nathalia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 284.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 37,
        "descricao": "C/ zíper Tecido crepe c/ elastano",
        "imagem": "assets/imagens/produtos/vestido-nathalia.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Nathalia\",\"assets/imagens/produtos/vestido-nathalia.jpg\"]",
        "slug": "vestido-nathalia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Janaina",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 38,
        "imagem": "assets/imagens/produtos/blusa-janaina.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Janaina\",\"assets/imagens/produtos/blusa-janaina.png\"]",
        "slug": "blusa-janaina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Poliana",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 39,
        "imagem": "assets/imagens/produtos/saia-poliana.png",
        "identityKey": "produto:[\"Saias\",\"Saia Poliana\",\"assets/imagens/produtos/saia-poliana.png\"]",
        "slug": "saia-poliana",
        "blackFriday": false,
        "variacoes": [{"id":"v-a294a6dbd33fac37","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-poliana.png","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":189.81,"sourceIdentity":"ocorrencia:h.5b2b300aeff19fd9_62:produto:2"},{"id":"v-4cec67d3634efef9","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-poliana-variacao-2-3a87ececcc83.jpg","tamanhos":["PP","P","M","GG"],"codigoFornecedor":"01225","precoRegular":189.81,"sourceIdentity":"ocorrencia:h.7a02bc1cfeee948c_133:produto:2"},{"id":"v-33ab785ac36eb87e","nome":"Variação 3","imagem":"assets/imagens/produtos/saia-poliana-variacao-3-8ce300519855.jpg","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":"01225","precoRegular":189.81,"sourceIdentity":"ocorrencia:h.3c8bd93431bd810a_76:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Perola",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","EXG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 40,
        "imagem": "assets/imagens/produtos/vestido-perola.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Perola\",\"assets/imagens/produtos/vestido-perola.jpg\"]",
        "slug": "vestido-perola",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Virgínia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 41,
        "imagem": "assets/imagens/produtos/vestido-virginia.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Virgínia\",\"assets/imagens/produtos/vestido-virginia.jpg\"]",
        "slug": "vestido-virginia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Rosángela",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 493.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 42,
        "imagem": "assets/imagens/produtos/vestido-rosangela.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Rosángela\",\"assets/imagens/produtos/vestido-rosangela.jpg\"]",
        "slug": "vestido-rosangela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 43,
        "imagem": "assets/imagens/produtos/vestido-lana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Lana\",\"assets/imagens/produtos/vestido-lana.jpg\"]",
        "slug": "vestido-lana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Brenda",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 44,
        "imagem": "assets/imagens/produtos/vestido-brenda.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Brenda\",\"assets/imagens/produtos/vestido-brenda.png\"]",
        "slug": "vestido-brenda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Luiza",
        "codigoFornecedor": "01420",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 132.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "GG",
            "48",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 45,
        "imagem": "assets/imagens/produtos/blusa-luiza.png",
        "identityKey": "codigo:01420",
        "slug": "blusa-luiza",
        "blackFriday": false,
        "variacoes": [{"id":"v-741b26acf7fca958","nome":"Variação 1 — Malha Viscolycra","imagem":"assets/imagens/produtos/blusa-luiza.png","tamanhos":null,"codigoFornecedor":"01420","precoRegular":132.81,"sourceIdentity":"ocorrencia:h.7a3b86d4d9cc4d91_27:produto:1","descricao":"Modelagem Haglan. Tecido Malha Viscolycra. *","entregaRapida":false,"subgrupoTecnico":"Malha Viscolycra / modelagem Haglan"},{"id":"v-ecef82470df68358","nome":"Variação 2 — Malha Premium","imagem":"assets/imagens/produtos/blusa-luiza-variacao-2-b17fcb423b8f.png","tamanhos":["48","52","54"],"codigoFornecedor":"01420","precoRegular":132.81,"sourceIdentity":"ocorrencia:h.7572c8fabe61e7e8_66:produto:1","descricao":"Tecido Malha Premium. *","entregaRapida":false,"subgrupoTecnico":"Malha Premium"},{"id":"v-b35fa46fb642c93a","nome":"Variação 3 — Malha Premium","imagem":"assets/imagens/produtos/saia-karol-plus-variacao-2-38698349d097.png","tamanhos":["52"],"codigoFornecedor":"01420","precoRegular":132.81,"sourceIdentity":"ocorrencia:h.7572c8fabe61e7e8_82:produto:1","descricao":"Tecido Malha Premium. *","entregaRapida":false,"subgrupoTecnico":"Malha Premium"},{"id":"v-bf47a7dd4123144d","nome":"Variação 4 — Malha Viscolycra","imagem":"assets/imagens/produtos/blusa-luiza-variacao-4-91053bbd6bb6.jpg","tamanhos":["52"],"codigoFornecedor":"01420","precoRegular":132.81,"sourceIdentity":"ocorrencia:h.6d8a80f8fd922690_10:produto:1","descricao":"Modelagem Haglan. Tecido Malha Viscolycra. *","entregaRapida":false,"subgrupoTecnico":"Malha Viscolycra / modelagem Haglan"},{"id":"v-5205ed001ebf9f61","nome":"Variação 5 — Malha Viscolycra","imagem":"assets/imagens/produtos/blusa-luiza-variacao-5-69bb45339c8d.jpg","tamanhos":["48","52","54"],"codigoFornecedor":"01420","precoRegular":132.81,"sourceIdentity":"ocorrencia:h.6d8a80f8fd922690_31:produto:1","descricao":"Modelagem Haglan. Tecido Malha Viscolycra","entregaRapida":false,"subgrupoTecnico":"Malha Viscolycra / modelagem Haglan"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Livia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 46,
        "imagem": "assets/imagens/produtos/vestido-livia.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Livia\",\"assets/imagens/produtos/vestido-livia.png\"]",
        "slug": "vestido-livia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Melissa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 410.21,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 47,
        "imagem": "assets/imagens/produtos/vestido-melissa.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Melissa\",\"assets/imagens/produtos/vestido-melissa.jpg\"]",
        "slug": "vestido-melissa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cristal",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 48,
        "imagem": "assets/imagens/produtos/vestido-cristal.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Cristal\",\"assets/imagens/produtos/vestido-cristal.jpg\"]",
        "slug": "vestido-cristal",
        "blackFriday": false,
        "variacoes": [{"id":"v-ba6bd5278fff613c","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-cristal.jpg","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":360.81,"sourceIdentity":"ocorrencia:h.5307565d6b0d374d_42:produto:1"},{"id":"v-5115c3cbbbb9cc44","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-cristal-variacao-2-27ed6260b73e.jpg","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":360.81,"sourceIdentity":"ocorrencia:h.5307565d6b0d374d_44:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Adriana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 49,
        "imagem": "assets/imagens/produtos/vestido-adriana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Adriana\",\"assets/imagens/produtos/vestido-adriana.jpg\"]",
        "slug": "vestido-adriana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Milena",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 50,
        "imagem": "assets/imagens/produtos/vestido-milena.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Milena\",\"assets/imagens/produtos/vestido-milena.png\"]",
        "slug": "vestido-milena",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Jamily",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 51,
        "imagem": "assets/imagens/produtos/vestido-jamily.png",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Jamily\",\"assets/imagens/produtos/vestido-jamily.png\"]",
        "slug": "vestido-jamily",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Alika",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 52,
        "imagem": "assets/imagens/produtos/conjunto-alika.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Alika\",\"assets/imagens/produtos/conjunto-alika.jpg\"]",
        "slug": "conjunto-alika",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Isla",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": ["G"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 53,
        "imagem": "assets/imagens/produtos/vestido-isla.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Isla\",\"assets/imagens/produtos/vestido-isla.jpg\"]",
        "slug": "vestido-isla",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Sabrina",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 54,
        "imagem": "assets/imagens/produtos/blusa-sabrina.jpg",
        "identityKey": "produto:[\"Blusas\",\"Blusa Sabrina\",\"assets/imagens/produtos/blusa-sabrina.jpg\"]",
        "slug": "blusa-sabrina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Zaia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": ["P"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 55,
        "imagem": "assets/imagens/produtos/vestido-zaia.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Zaia\",\"assets/imagens/produtos/vestido-zaia.jpg\"]",
        "slug": "vestido-zaia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "T-Shirt Personalizada",
        "codigoFornecedor": "00982",
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 94.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 56,
        "imagem": "assets/imagens/produtos/t-shirt-personalizada.png",
        "identityKey": "codigo:00982",
        "slug": "t-shirt-personalizada",
        "blackFriday": false,
        "variacoes": [{"id":"v-3a135faa112bef99","nome":"Variação 1","imagem":"assets/imagens/produtos/t-shirt-personalizada.png","tamanhos":["P","M","G","GG"],"codigoFornecedor":"00982","precoRegular":94.81,"sourceIdentity":"ocorrencia:h.77ab853c4c53c01d_54:produto:1"},{"id":"v-e4a0cbc85bfff3f7","nome":"Variação 2","imagem":"assets/imagens/produtos/t-shirt-personalizada-variacao-2-f7f75ab41907.png","tamanhos":["P","M"],"codigoFornecedor":"00982","precoRegular":94.81,"sourceIdentity":"ocorrencia:h.3a0a20fffeccd768_37:produto:1"},{"id":"v-f0000d4ceaff5284","nome":"Variação 3","imagem":"assets/imagens/produtos/t-shirt-personalizada-variacao-3-df111652efb8.png","tamanhos":["M","G","GG"],"codigoFornecedor":"00982","precoRegular":94.81,"sourceIdentity":"ocorrencia:h.77ab853c4c53c01d_42:produto:1"},{"id":"v-1d9439a4ca7107fa","nome":"Variação 4","imagem":"assets/imagens/produtos/t-shirt-personalizada-variacao-4-82b4f61a72e8.png","tamanhos":["P","M","G","GG"],"codigoFornecedor":"00982","precoRegular":94.81,"sourceIdentity":"ocorrencia:h.77ab853c4c53c01d_37:produto:1"},{"id":"v-565caecae387705e","nome":"Variação 5","imagem":"assets/imagens/produtos/t-shirt-personalizada-variacao-5-58e63b27db54.png","tamanhos":["P","M","G","GG"],"codigoFornecedor":"00982","precoRegular":94.81,"sourceIdentity":"ocorrencia:h.3cb64f1bd871d19f_5:produto:1"},{"id":"v-599b829245ad178e","nome":"Variação 6","imagem":"assets/imagens/produtos/t-shirt-personalizada-variacao-6-f5f1b1b97059.png","tamanhos":["P","M"],"codigoFornecedor":"00982","precoRegular":94.81,"sourceIdentity":"ocorrencia:h.77ab853c4c53c01d_48:produto:1"}]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Joana",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 57,
        "imagem": "assets/imagens/produtos/saia-joana.png",
        "identityKey": "produto:[\"Saias\",\"Saia Joana\",\"assets/imagens/produtos/saia-joana.png\"]",
        "slug": "saia-joana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Samantha",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","GG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 58,
        "imagem": "assets/imagens/produtos/vestido-samantha.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Samantha\",\"assets/imagens/produtos/vestido-samantha.jpg\"]",
        "slug": "vestido-samantha",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ellen",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 59,
        "imagem": "assets/imagens/produtos/vestido-ellen.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Ellen\",\"assets/imagens/produtos/vestido-ellen.jpg\"]",
        "slug": "vestido-ellen",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Alice",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 60,
        "imagem": "assets/imagens/produtos/vestido-alice.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Alice\",\"assets/imagens/produtos/vestido-alice.jpg\"]",
        "slug": "vestido-alice",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Marina",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 61,
        "imagem": "assets/imagens/produtos/vestido-marina.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Marina\",\"assets/imagens/produtos/vestido-marina.jpg\"]",
        "slug": "vestido-marina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lucy",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 62,
        "imagem": "assets/imagens/produtos/vestido-lucy.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Lucy\",\"assets/imagens/produtos/vestido-lucy.jpg\"]",
        "slug": "vestido-lucy",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Raissa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 63,
        "imagem": "assets/imagens/produtos/vestido-raissa.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Raissa\",\"assets/imagens/produtos/vestido-raissa.jpg\"]",
        "slug": "vestido-raissa",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-553ebe96bab67ec8",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-raissa.jpg",
                "tamanhos": [
                    "PP",
                    "P",
                    "M",
                    "G",
                    "GG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 341.81,
                "sourceIdentity": "ocorrencia:h.7839c35670928089_10:produto:1"
            },
            {
                "id": "v-e1cf13d96b9192a8",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-raissa-variacao-2-39dd986fcade.jpg",
                "tamanhos": [
                    "PP",
                    "P",
                    "M",
                    "G",
                    "GG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 341.81,
                "sourceIdentity": "ocorrencia:h.b803393a83e35fa_48:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ana Clara",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 281.01,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 64,
        "imagem": "assets/imagens/produtos/vestido-ana-clara.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Ana Clara\",\"assets/imagens/produtos/vestido-ana-clara.jpg\"]",
        "slug": "vestido-ana-clara",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-cc2caf28114f94a7",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-ana-clara.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 281.01,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_146:produto:1"
            },
            {
                "id": "v-fbed9e615ca3aaad",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-ana-clara-variacao-2-be4e6b78c837.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 281.01,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_80:produto:1"
            },
            {
                "id": "v-2084d8a9b844f8f3",
                "nome": "Variação 3",
                "imagem": "assets/imagens/produtos/vestido-ana-clara-variacao-3-dadcb118666e.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 281.01,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_144:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Elise",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 65,
        "imagem": "assets/imagens/produtos/vestido-elise.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Elise\",\"assets/imagens/produtos/vestido-elise.jpg\"]",
        "slug": "vestido-elise",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Rose",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 66,
        "imagem": "assets/imagens/produtos/saia-rose.png",
        "identityKey": "produto:[\"Saias\",\"Saia Rose\",\"assets/imagens/produtos/saia-rose.png\"]",
        "slug": "saia-rose",
        "blackFriday": false,
        "variacoes": [{"id":"v-42f0ecd740d7ce4c","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-rose.png","tamanhos":["PP","P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":151.81,"sourceIdentity":"ocorrencia:h.b803393a83e35fa_52:produto:2"},{"id":"v-0dd350a0e890d3e1","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-rose-variacao-2-fef81a3f343f.jpg","tamanhos":["PP","P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":151.81,"sourceIdentity":"ocorrencia:h.16a47160161ec21f_136:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Marly",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 67,
        "imagem": "assets/imagens/produtos/saia-marly.png",
        "identityKey": "produto:[\"Saias\",\"Saia Marly\",\"assets/imagens/produtos/saia-marly.png\"]",
        "slug": "saia-marly",
        "blackFriday": false,
        "variacoes": [{"id":"v-e2f3929eab6f8380","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-marly.png","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.b803393a83e35fa_38:produto:2"},{"id":"v-9887a806b14f9861","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-marly-variacao-2-c3fb257a5799.jpg","tamanhos":["M"],"codigoFornecedor":"01330","precoRegular":189.81,"sourceIdentity":"ocorrencia:h.5b3b8106ae64012_10:produto:1"},{"id":"v-de29d2cd09e94e1f","nome":"Variação 3","imagem":"assets/imagens/produtos/saia-marly-variacao-3-475d5d1f4b4c.jpg","tamanhos":["M","G","EXG"],"codigoFornecedor":null,"precoRegular":189.81,"sourceIdentity":"ocorrencia:h.427110863c0bb3c0_41:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Livia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 68,
        "imagem": "assets/imagens/produtos/blusa-livia.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Livia\",\"assets/imagens/produtos/blusa-livia.png\"]",
        "slug": "blusa-livia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Melinda",
        "codigoFornecedor": "01064",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 69,
        "imagem": "assets/imagens/produtos/saia-melinda.png",
        "identityKey": "codigo:01064",
        "slug": "saia-melinda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lucila",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 70,
        "imagem": "assets/imagens/produtos/vestido-lucila.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Lucila\",\"assets/imagens/produtos/vestido-lucila.jpg\"]",
        "slug": "vestido-lucila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Lúcia",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 284.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 10,
        "imagem": "assets/imagens/produtos/saia-lucia.png",
        "blackFriday": false,
        "descricao": "Com zíper. Com botão funcional. Com bolsos. Tecido alfaiataria marrant",
        "identityKey": "produto:[\"Saias\",\"Saia Lúcia\",\"assets/imagens/produtos/saia-lucia.png\"]",
        "slug": "saia-lucia",
        "variacoes": [{"id":"v-c2e579a512c57c02","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-lucia.png","tamanhos":["P","M","G","GG"],"codigoFornecedor":null,"precoRegular":284.81,"sourceIdentity":"ocorrencia:h.7d6ac199d31f5e08_66:produto:2","descricao":"longa com bolsos. Tecido","entregaRapida":false},{"id":"v-0e2f6b95f0e87bad","nome":"Variação 2","imagem":"assets/imagens/produtos/blusa-betania-variacao-2-a9ed24cb7172.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":284.81,"sourceIdentity":"ocorrencia:h.460e66e62eb61fb7_78:produto:2","descricao":"Com zíper. Com botão funcional. Com bolsos. Tecido alfaiataria marrant","entregaRapida":false}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mariah",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 72,
        "imagem": "assets/imagens/produtos/vestido-mariah.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Mariah\",\"assets/imagens/produtos/vestido-mariah.jpg\"]",
        "slug": "vestido-mariah",
        "blackFriday": false,
        "variacoes": [{"id":"v-4a185ab1e239505b","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-mariah.jpg","tamanhos":["PP","P","M","G"],"codigoFornecedor":null,"precoRegular":379.81,"sourceIdentity":"ocorrencia:h.3d6998c265be4cc9_68:produto:1"},{"id":"v-8dc33cd08b92e09a","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-mariah-variacao-2-f6555cf5457a.jpg","tamanhos":["PP","P","M","G"],"codigoFornecedor":null,"precoRegular":379.81,"sourceIdentity":"ocorrencia:h.3d6998c265be4cc9_70:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cleo",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M","G"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 73,
        "imagem": "assets/imagens/produtos/vestido-cleo.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Cleo\",\"assets/imagens/produtos/vestido-cleo.jpg\"]",
        "slug": "vestido-cleo",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Camila",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 74,
        "imagem": "assets/imagens/produtos/vestido-camila.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Camila\",\"assets/imagens/produtos/vestido-camila.jpg\"]",
        "slug": "vestido-camila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Elen",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 75,
        "imagem": "assets/imagens/produtos/vestido-elen.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Elen\",\"assets/imagens/produtos/vestido-elen.jpg\"]",
        "slug": "vestido-elen",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Késia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 76,
        "imagem": "assets/imagens/produtos/vestido-kesia.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Késia\",\"assets/imagens/produtos/vestido-kesia.jpg\"]",
        "slug": "vestido-kesia",
        "blackFriday": false,
        "variacoes": [{"id":"v-6b459c566a26142f","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-kesia.jpg","tamanhos":["PP","P","M","GG"],"codigoFornecedor":null,"precoRegular":379.81,"sourceIdentity":"ocorrencia:h.6e7bf57d9168e243_15:produto:1"},{"id":"v-0c4b87ce2be2fa15","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-kesia-variacao-2-9f970d27e155.jpg","tamanhos":["PP","M"],"codigoFornecedor":null,"precoRegular":379.81,"sourceIdentity":"ocorrencia:h.2e9fea568df14bed_49:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Vania",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 77,
        "imagem": "assets/imagens/produtos/saia-vania.png",
        "identityKey": "produto:[\"Saias\",\"Saia Vania\",\"assets/imagens/produtos/saia-vania.png\"]",
        "slug": "saia-vania",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Luana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 78,
        "descricao": "Botões funcionais Tecido tweed de malha crepe pele de pêssego nas mangas e na gola",
        "imagem": "assets/imagens/produtos/vestido-luana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Luana\",\"assets/imagens/produtos/vestido-luana.jpg\"]",
        "slug": "vestido-luana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Alice",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 79,
        "imagem": "assets/imagens/produtos/blusa-alice.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Alice\",\"assets/imagens/produtos/blusa-alice.png\"]",
        "slug": "blusa-alice",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-630536e90c5ff95e",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blusa-alice.png",
                "tamanhos": [
                    "M",
                    "G",
                    "GG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 170.81,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_132:produto:1"
            },
            {
                "id": "v-ebe9ac12c362bfc5",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blusa-alice-variacao-2-45c8cf22aed5.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 170.81,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_134:produto:1"
            },
            {
                "id": "v-fa17f400b7b67a87",
                "nome": "Variação 3",
                "imagem": "assets/imagens/produtos/blusa-alice-variacao-3-fef81a3f343f.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 170.81,
                "sourceIdentity": "ocorrencia:h.16a47160161ec21f_136:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Body Leticia",
        "codigoFornecedor": null,
        "categoria": "Outros",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 80,
        "imagem": "assets/imagens/produtos/body-leticia.png",
        "identityKey": "produto:[\"Outros\",\"Body Leticia\",\"assets/imagens/produtos/body-leticia.png\"]",
        "slug": "body-leticia",
        "blackFriday": false,
        "variacoes": [{"id":"v-7b49937d568f191b","nome":"Variação 1","imagem":"assets/imagens/produtos/body-leticia.png","tamanhos":["M","G"],"codigoFornecedor":null,"precoRegular":208.81,"sourceIdentity":"ocorrencia:h.16a47160161ec21f_10:produto:1"},{"id":"v-2cc35e441304533e","nome":"Variação 2","imagem":"assets/imagens/produtos/body-leticia-variacao-2-7664abba99e3.jpg","tamanhos":["M"],"codigoFornecedor":null,"precoRegular":208.81,"sourceIdentity":"ocorrencia:h.70e8bb758ccd53a_15:produto:1"},{"id":"v-3e47507b8c367308","nome":"Variação 3","imagem":"assets/imagens/produtos/body-leticia-variacao-3-1b833483e103.jpg","tamanhos":["M","G"],"codigoFornecedor":null,"precoRegular":208.81,"sourceIdentity":"ocorrencia:h.7a02bc1cfeee948c_68:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Dara",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 81,
        "imagem": "assets/imagens/produtos/conjunto-dara.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Dara\",\"assets/imagens/produtos/conjunto-dara.jpg\"]",
        "slug": "conjunto-dara",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Eliete",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 82,
        "imagem": "assets/imagens/produtos/vestido-eliete.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Eliete\",\"assets/imagens/produtos/vestido-eliete.jpg\"]",
        "slug": "vestido-eliete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Júlia",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 83,
        "imagem": "assets/imagens/produtos/saia-julia.jpg",
        "identityKey": "produto:[\"Saias\",\"Saia Júlia\",\"assets/imagens/produtos/saia-julia.jpg\"]",
        "slug": "saia-julia",
        "blackFriday": false,
        "variacoes": [{"id":"v-2bc48c1b9f0bcc18","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-julia.jpg","tamanhos":["PP","P","G","GG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.7798d1520dd3501f_15:produto:1"},{"id":"v-dae28497f9aa76c5","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-julia-variacao-2-0b533bc0a235.png","tamanhos":["PP","P","M","G","GG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.2503c9b21a5750cb_33:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Conjunto Marisa",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 84,
        "descricao": "Casaco com botões funcionais / detalhes em fita de veludo / laço removível Saia com zíper Tecido tweed de malha",
        "imagem": "assets/imagens/produtos/conjunto-marisa.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Marisa\",\"assets/imagens/produtos/conjunto-marisa.jpg\"]",
        "slug": "conjunto-marisa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Cléo",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 85,
        "imagem": "assets/imagens/produtos/camisa-cleo.jpg",
        "identityKey": "produto:[\"Camisas\",\"Camisa Cléo\",\"assets/imagens/produtos/camisa-cleo.jpg\"]",
        "slug": "camisa-cleo",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Amanda",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": ["M"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 86,
        "imagem": "assets/imagens/produtos/blusa-amanda.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Amanda\",\"assets/imagens/produtos/blusa-amanda.png\"]",
        "slug": "blusa-amanda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Fiorella",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 87,
        "imagem": "assets/imagens/produtos/blusa-fiorella.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Fiorella\",\"assets/imagens/produtos/blusa-fiorella.png\"]",
        "slug": "blusa-fiorella",
        "blackFriday": false,
        "variacoes": [{"id":"v-32d2ad0221816b11","nome":"Variação 1","imagem":"assets/imagens/produtos/blusa-fiorella.png","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.31e5fa2d59a70a4b_0:produto:1"},{"id":"v-c798bef73b235182","nome":"Variação 2","imagem":"assets/imagens/produtos/blusa-fiorella-variacao-2-16aa5e3e2d65.jpg","tamanhos":["P","M","G","GG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.7b34787e7b8ea468_26:produto:1"},{"id":"v-dc17fdf209403812","nome":"Variação 3","imagem":"assets/imagens/produtos/blusa-fiorella-variacao-3-9731eed1353a.jpg","tamanhos":["M","G","GG"],"codigoFornecedor":null,"precoRegular":227.81,"sourceIdentity":"ocorrencia:h.7b34787e7b8ea468_40:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blazer Joyce",
        "codigoFornecedor": null,
        "categoria": "Blazers",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "50"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 88,
        "imagem": "assets/imagens/produtos/blazer-joyce.png",
        "identityKey": "produto:[\"Blazers\",\"Blazer Joyce\",\"assets/imagens/produtos/blazer-joyce.png\"]",
        "slug": "blazer-joyce",
        "variantGroup": "visual-adcc987657cb9412",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-a3ab93e148a22b40",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blazer-joyce.png",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "50"
                ],
                "codigoFornecedor": null,
                "precoRegular": 303.81,
                "sourceIdentity": "ocorrencia:h.7a02bc1cfeee948c_149:produto:1"
            },
            {
                "id": "v-7434233740296ebb",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blazer-joyce-variacao-2-421a747873c6.png",
                "tamanhos": [
                    "50"
                ],
                "codigoFornecedor": null,
                "precoRegular": 303.81,
                "sourceIdentity": "ocorrencia:h.6bc989553b66b5bf_0:produto:1"
            },
            {
                "id": "v-406661010b0852b6",
                "nome": "Variação 3",
                "imagem": "assets/imagens/produtos/blazer-joyce-2ee7cbfc205c.png",
                "tamanhos": [
                    "P",
                    "M",
                    "48",
                    "50"
                ],
                "codigoFornecedor": null,
                "precoRegular": 303.81,
                "sourceIdentity": "ocorrencia:h.7c88f50cb76dbcce_80:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Raquel",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 89,
        "imagem": "assets/imagens/produtos/conjunto-raquel.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Raquel\",\"assets/imagens/produtos/conjunto-raquel.jpg\"]",
        "slug": "conjunto-raquel",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Clarice",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 90,
        "imagem": "assets/imagens/produtos/blusa-clarice.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Clarice\",\"assets/imagens/produtos/blusa-clarice.png\"]",
        "slug": "blusa-clarice",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sabrina",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 91,
        "imagem": "assets/imagens/produtos/saia-sabrina.png",
        "identityKey": "produto:[\"Saias\",\"Saia Sabrina\",\"assets/imagens/produtos/saia-sabrina.png\"]",
        "slug": "saia-sabrina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Aline",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 92,
        "imagem": "assets/imagens/produtos/camisa-aline.jpg",
        "identityKey": "produto:[\"Camisas\",\"Camisa Aline\",\"assets/imagens/produtos/camisa-aline.jpg\"]",
        "slug": "camisa-aline",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Marieta",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": ["G","GG"],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 93,
        "imagem": "assets/imagens/produtos/vestido-marieta.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Marieta\",\"assets/imagens/produtos/vestido-marieta.jpg\"]",
        "slug": "vestido-marieta",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Angela",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 94,
        "imagem": "assets/imagens/produtos/blusa-angela.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Angela\",\"assets/imagens/produtos/blusa-angela.png\"]",
        "slug": "blusa-angela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Marly",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 95,
        "imagem": "assets/imagens/produtos/camisa-marly.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Marly\",\"assets/imagens/produtos/camisa-marly.png\"]",
        "slug": "camisa-marly",
        "blackFriday": false,
        "variacoes": [{"id":"v-8ea3400273c572ed","nome":"Variação 1","imagem":"assets/imagens/produtos/camisa-marly.png","tamanhos":["P"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.5fc08cc4faa53d1_5:produto:1"},{"id":"v-15bcfc18d049bf17","nome":"Variação 2","imagem":"assets/imagens/produtos/camisa-marly-variacao-2-6ebd240a16cc.jpg","tamanhos":["P","M","G"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.5c4bff13b5001ea7_32:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Renata",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 96,
        "imagem": "assets/imagens/produtos/saia-renata.png",
        "identityKey": "produto:[\"Saias\",\"Saia Renata\",\"assets/imagens/produtos/saia-renata.png\"]",
        "slug": "saia-renata",
        "blackFriday": false,
        "variacoes": [{"id":"v-0f7af52f1db6b4db","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-renata.png","tamanhos":["P","M","GG","EXG"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.16fc8e7b2c518878_60:produto:2"},{"id":"v-dee9005377b8aebc","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-renata-variacao-2-ff93246dfa39.png","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":246.81,"sourceIdentity":"ocorrencia:h.2768828739d49e35_15:produto:1"}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Regina",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 97,
        "imagem": "assets/imagens/produtos/blusa-regina.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Regina\",\"assets/imagens/produtos/blusa-regina.png\"]",
        "slug": "blusa-regina",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-cc9de077ecfd03e2",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blusa-regina.png",
                "tamanhos": [
                    "52",
                    "54"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.6ac97162d1fb31bb_26:produto:1"
            },
            {
                "id": "v-4f4ec828faf32767",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blusa-regina-variacao-2-37f2b85fa286.png",
                "tamanhos": [
                    "50",
                    "52",
                    "54"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.6ac97162d1fb31bb_31:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Thaís",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 98,
        "imagem": "assets/imagens/produtos/blusa-thais.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Thaís\",\"assets/imagens/produtos/blusa-thais.png\"]",
        "slug": "blusa-thais",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Daniela",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 99,
        "imagem": "assets/imagens/produtos/blusa-daniela.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Daniela\",\"assets/imagens/produtos/blusa-daniela.png\"]",
        "slug": "blusa-daniela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Olivia",
        "codigoFornecedor": "01220",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 161.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 100,
        "imagem": "assets/imagens/produtos/blusa-olivia.png",
        "identityKey": "codigo:01220",
        "slug": "blusa-olivia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Olivia",
        "codigoFornecedor": "01012",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "50"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 101,
        "imagem": "assets/imagens/produtos/blusa-olivia-01012.png",
        "identityKey": "codigo:01012",
        "slug": "blusa-olivia-2",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ana",
        "codigoFornecedor": "00577",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 102,
        "imagem": "assets/imagens/produtos/saia-ana.png",
        "identityKey": "codigo:00577",
        "slug": "saia-ana",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Bianca",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 103,
        "imagem": "assets/imagens/produtos/blusa-bianca.png",
        "identityKey": "produto:[\"Blusas\",\"Blusa Bianca\",\"assets/imagens/produtos/blusa-bianca.png\"]",
        "slug": "blusa-bianca",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Karol (Plus)",
        "codigoFornecedor": "00507",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 104.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 104,
        "imagem": "assets/imagens/produtos/saia-karol-plus.png",
        "identityKey": "codigo:00507",
        "slug": "saia-karol-plus",
        "blackFriday": false,
        "variacoes": [{"id":"v-83ba307fb1b79b89","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-karol-plus.png","tamanhos":["50","52","54"],"codigoFornecedor":"00507","precoRegular":104.31,"sourceIdentity":"ocorrencia:h.7e2ef3e315a376ed_80:produto:2"},{"id":"v-26d0a374f56bb41c","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-karol-plus-variacao-2-38698349d097.png","tamanhos":["48","50","52","54"],"codigoFornecedor":"00507","precoRegular":104.31,"sourceIdentity":"ocorrencia:h.7572c8fabe61e7e8_82:produto:2"}],
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Rejane",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 105,
        "descricao": "Detalhes em gripir / lastex nas costas Tecido chiffon bordado",
        "imagem": "assets/imagens/produtos/vestido-rejane.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Rejane\",\"assets/imagens/produtos/vestido-rejane.jpg\"]",
        "slug": "vestido-rejane",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Eliz",
        "codigoFornecedor": "01273",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 106,
        "imagem": "assets/imagens/produtos/blusa-eliz.png",
        "identityKey": "codigo:01273",
        "slug": "blusa-eliz",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-6f1e8d2cd652c25a",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blusa-eliz.png",
                "tamanhos": [
                    "P",
                    "M",
                    "G"
                ],
                "codigoFornecedor": "01273",
                "precoRegular": 151.81,
                "sourceIdentity": "ocorrencia:h.78f93ef23e62f960_10:produto:1"
            },
            {
                "id": "v-3c2145612e3df2ad",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blusa-eliz-variacao-2-f94eb81d13fa.jpg",
                "tamanhos": [
                    "M",
                    "GG"
                ],
                "codigoFornecedor": "01273",
                "precoRegular": 151.81,
                "sourceIdentity": "ocorrencia:h.427110863c0bb3c0_74:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Stela",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 107,
        "imagem": "assets/imagens/produtos/saia-stela.png",
        "identityKey": "produto:[\"Saias\",\"Saia Stela\",\"assets/imagens/produtos/saia-stela.png\"]",
        "slug": "saia-stela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Bianca",
        "codigoFornecedor": "01260",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 108,
        "imagem": "assets/imagens/produtos/vestido-bianca.jpg",
        "identityKey": "codigo:01260",
        "slug": "vestido-bianca",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": true,
        "nome": "Vestido Débora",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 109,
        "descricao": "com zíper / botões não funcionais Tecido tricoline",
        "imagem": "assets/imagens/produtos/vestido-debora.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Débora\",\"assets/imagens/produtos/vestido-debora.jpg\"]",
        "slug": "vestido-debora",
        "blackFriday": false,
        "variacoes": [{"id":"v-6ae5125d4bb6ea23","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-debora.jpg","tamanhos":["P","M","G","EXG"],"codigoFornecedor":null,"precoRegular":436.81,"sourceIdentity":"ocorrencia:h.5c4bff13b5001ea7_40:produto:1","descricao":"com zíper / botões não funcionais. Tecido tricoline","entregaRapida":true},{"id":"v-ab45bafd7a28f735","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-debora-variacao-2-f529567ec78b.jpg","tamanhos":["P","M","G"],"codigoFornecedor":"01428","precoRegular":436.81,"sourceIdentity":"ocorrencia:h.530b9de0c83833b2_16:produto:1","descricao":"Botões não funcionais / com zíper. Tecido tricoline c/ elastano","entregaRapida":false}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Rosane",
        "codigoFornecedor": "00436",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 110,
        "imagem": "assets/imagens/produtos/saia-rosane.png",
        "identityKey": "codigo:00436",
        "slug": "saia-rosane",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-10a97d572d82dc92",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/saia-rosane.png",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": "00436",
                "precoRegular": 151.81,
                "sourceIdentity": "ocorrencia:h.2bfe404760e0b808_36:produto:2"
            },
            {
                "id": "v-11ff430949691a83",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/saia-rosane-variacao-2-d7b400559e97.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": "00436",
                "precoRegular": 151.81,
                "sourceIdentity": "ocorrencia:h.600a5c2c788fd3a9_26:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Karol",
        "codigoFornecedor": "01253",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "48",
            "50",
            "52",
            "54"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 111,
        "imagem": "assets/imagens/produtos/blusa-karol.png",
        "identityKey": "codigo:01253",
        "slug": "blusa-karol",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ludmila",
        "codigoFornecedor": "01117",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 112,
        "imagem": "assets/imagens/produtos/saia-ludmila.png",
        "identityKey": "codigo:01117",
        "slug": "saia-ludmila",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Jane",
        "codigoFornecedor": "01374",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 113,
        "imagem": "assets/imagens/produtos/saia-jane.png",
        "identityKey": "codigo:01374",
        "slug": "saia-jane",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Janaína",
        "codigoFornecedor": "00646",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 87.21,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 114,
        "imagem": "assets/imagens/produtos/saia-janaina.png",
        "identityKey": "codigo:00646",
        "slug": "saia-janaina",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Janaina",
        "codigoFornecedor": "00493",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 130.91,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 115,
        "imagem": "assets/imagens/produtos/saia-janaina.jpg",
        "identityKey": "codigo:00493",
        "slug": "saia-janaina-2",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Marisa",
        "codigoFornecedor": "01346",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 116,
        "imagem": "assets/imagens/produtos/blusa-marisa.png",
        "identityKey": "codigo:01346",
        "slug": "blusa-marisa",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Damares",
        "codigoFornecedor": "01128",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 117,
        "imagem": "assets/imagens/produtos/vestido-damares.jpg",
        "identityKey": "codigo:01128",
        "slug": "vestido-damares",
        "blackFriday": false,
        "variacoes": [
            {
                "id": "v-47de74f7888f346e",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-damares.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "EXG"
                ],
                "codigoFornecedor": "01128",
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.600a5c2c788fd3a9_20:produto:1"
            },
            {
                "id": "v-8343b904f22ac6b0",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-damares-variacao-2-0a2832b2aefb.jpg",
                "tamanhos": [
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": "01128",
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.7b95c49e4de9dbe3_12:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Elizete",
        "codigoFornecedor": "01263",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 118,
        "imagem": "assets/imagens/produtos/vestido-elizete.jpg",
        "identityKey": "codigo:01263",
        "slug": "vestido-elizete",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Luna",
        "codigoFornecedor": "01111",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 207.1,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 119,
        "imagem": "assets/imagens/produtos/blusa-luna.png",
        "identityKey": "codigo:01111",
        "slug": "blusa-luna",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Rafaela",
        "codigoFornecedor": "00432",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 120,
        "imagem": "assets/imagens/produtos/vestido-rafaela.jpg",
        "identityKey": "codigo:00432",
        "slug": "vestido-rafaela",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Kátia",
        "codigoFornecedor": "01073",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 121,
        "imagem": "assets/imagens/produtos/blusa-katia.png",
        "identityKey": "codigo:01073",
        "slug": "blusa-katia",
        "blackFriday": false,
        "variacoes": [{"id":"v-80379cf6cf6013e4","nome":"Variação 1","imagem":"assets/imagens/produtos/blusa-katia.png","tamanhos":["P","M"],"codigoFornecedor":"01073","precoRegular":151.81,"sourceIdentity":"ocorrencia:h.75ce6654935a3863_42:produto:1","descricao":"Tecido Crepe Pele de Pêssego","entregaRapida":false},{"id":"v-6cd9f199f8d9efa9","nome":"Variação 2","imagem":"assets/imagens/produtos/blusa-katia-variacao-2-fc65a96907a5.jpg","tamanhos":["P"],"codigoFornecedor":"01073","precoRegular":151.81,"sourceIdentity":"ocorrencia:h.4466175e626b4eb8_134:produto:1","descricao":"Tecido Crepe Pele de Pêssego","entregaRapida":false}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Mel",
        "codigoFornecedor": "00019",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 122,
        "imagem": "assets/imagens/produtos/blusa-mel.jpg",
        "identityKey": "codigo:00019",
        "slug": "blusa-mel",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Marê",
        "codigoFornecedor": "00988",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 123,
        "imagem": "assets/imagens/produtos/saia-mare.jpg",
        "identityKey": "codigo:00988",
        "slug": "saia-mare",
        "blackFriday": false,
        "variacoes": [{"id":"v-84eefad9cdb963ea","nome":"Variação 1","imagem":"assets/imagens/produtos/saia-mare.jpg","tamanhos":["PP"],"codigoFornecedor":"00988","precoRegular":170.81,"sourceIdentity":"ocorrencia:h.5c4bff13b5001ea7_60:produto:1","descricao":"Tecido Malha Poliamida","entregaRapida":false},{"id":"v-65aa7b23e6e71220","nome":"Variação 2","imagem":"assets/imagens/produtos/saia-mare-variacao-2-a26d482565c0.jpg","tamanhos":["PP","P","GG","EXG"],"codigoFornecedor":"00988","precoRegular":170.81,"sourceIdentity":"ocorrencia:h.3c8bd93431bd810a_37:produto:1","descricao":"Com zíper e botões não funcionais. Tecido Malha Poliamida","entregaRapida":false}],
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Vanda",
        "codigoFornecedor": "00957",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 124,
        "imagem": "assets/imagens/produtos/saia-vanda.jpg",
        "identityKey": "codigo:00957",
        "slug": "saia-vanda",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Rebeca",
        "codigoFornecedor": "01287",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 125,
        "imagem": "assets/imagens/produtos/saia-rebeca.jpg",
        "identityKey": "codigo:01287",
        "slug": "saia-rebeca",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Cecília",
        "codigoFornecedor": "00385",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "ordemCatalogo": 126,
        "imagem": "assets/imagens/produtos/saia-cecilia.jpg",
        "identityKey": "codigo:00385",
        "slug": "saia-cecilia",
        "blackFriday": false
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Celene",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","GG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 0,
        "descricao": "Com zíper. Tecido alfaiataria marrant",
        "imagem": "assets/imagens/produtos/vestido-celene.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Celene\",\"assets/imagens/produtos/vestido-celene.jpg\"]",
        "slug": "vestido-celene",
        "variacoes": [{"id":"v-68486ca5a0d36265","nome":"Variação 1","imagem":"assets/imagens/produtos/vestido-celene.jpg","tamanhos":["P","M","GG"],"codigoFornecedor":null,"precoRegular":417.81,"sourceIdentity":"ocorrencia:h.541ddc7c79674f6c_5:produto:1"},{"id":"v-0778f0090fe81fcb","nome":"Variação 2","imagem":"assets/imagens/produtos/vestido-celene-variacao-2-fb57a1756012.jpg","tamanhos":["P","M","GG"],"codigoFornecedor":null,"precoRegular":417.81,"sourceIdentity":"ocorrencia:h.541ddc7c79674f6c_10:produto:1"}]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cleo",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 1,
        "descricao": "Sem zíper. Com lastex na cintura atrás. Tecido chiffon estampado",
        "imagem": "assets/imagens/produtos/vestido-cleo-magnific.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Cleo\",\"assets/imagens/produtos/vestido-cleo-magnific.jpg\"]",
        "slug": "vestido-cleo-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Giovana",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 2,
        "descricao": "Com zíper. Tecido crepe pele de pêssego",
        "imagem": "assets/imagens/produtos/vestido-giovana.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Giovana\",\"assets/imagens/produtos/vestido-giovana.jpg\"]",
        "slug": "vestido-giovana"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Evelin",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 3,
        "descricao": "Com zíper. Tecido alfaiataria",
        "imagem": "assets/imagens/produtos/vestido-evelin.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Evelin\",\"assets/imagens/produtos/vestido-evelin.jpg\"]",
        "slug": "vestido-evelin"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Geisa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 4,
        "descricao": "Com zíper. Tecido chiffon estampado",
        "imagem": "assets/imagens/produtos/vestido-geisa.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Geisa\",\"assets/imagens/produtos/vestido-geisa.jpg\"]",
        "slug": "vestido-geisa"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Clara",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 398.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","M","EXG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 6,
        "descricao": "Com zíper. Com detalhes em gripir. Tecido sedinha estampada",
        "imagem": "assets/imagens/produtos/vestido-clara-magnific.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Clara\",\"assets/imagens/produtos/vestido-clara-magnific.jpg\"]",
        "slug": "vestido-clara-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Paula",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 7,
        "descricao": "Sem zíper. Com faixa. Com gola laço. Tecido chiffon trabalhado",
        "imagem": "assets/imagens/produtos/vestido-paula.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Paula\",\"assets/imagens/produtos/vestido-paula.jpg\"]",
        "slug": "vestido-paula"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Clarita",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","G","GG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 8,
        "descricao": "Com detalhes em gripir. Com zíper. Tecido lese de algodão",
        "imagem": "assets/imagens/produtos/vestido-clarita.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Clarita\",\"assets/imagens/produtos/vestido-clarita.jpg\"]",
        "slug": "vestido-clarita"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Sara",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 11,
        "descricao": "Com detalhes. Com botões funcionais. Tecido viscose maquinetada",
        "imagem": "assets/imagens/produtos/camisa-sara.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Sara\",\"assets/imagens/produtos/camisa-sara.png\"]",
        "slug": "camisa-sara"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Joana",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 265.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 12,
        "descricao": "Com lastex na cintura atrás. Sem zíper. Com detalhes em gripir. Tecido alfaiataria",
        "imagem": "assets/imagens/produtos/saia-joana-magnific.png",
        "identityKey": "produto:[\"Saias\",\"Saia Joana\",\"assets/imagens/produtos/saia-joana-magnific.png\"]",
        "slug": "saia-joana-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Camisa Lorena",
        "codigoFornecedor": null,
        "categoria": "Camisas",
        "preco": null,
        "precoRegular": 265.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": 13,
        "descricao": "Com botões funcionais. Manga longa. Tecido renda",
        "imagem": "assets/imagens/produtos/camisa-lorena.png",
        "identityKey": "produto:[\"Camisas\",\"Camisa Lorena\",\"assets/imagens/produtos/camisa-lorena.png\"]",
        "slug": "camisa-lorena"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Roberta",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -12,
        "descricao": "Sem zíper. Com lastex. Tecido chiffon trabalhado",
        "imagem": "assets/imagens/produtos/vestido-roberta-6a3c9ea45892.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Roberta\",\"assets/imagens/produtos/vestido-roberta-6a3c9ea45892.jpg\"]",
        "slug": "vestido-roberta-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Isabel",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -11,
        "descricao": "Com zíper. Tecido tule de renda",
        "imagem": "assets/imagens/produtos/vestido-isabel-7139e3962f61.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Isabel\",\"assets/imagens/produtos/vestido-isabel-7139e3962f61.jpg\"]",
        "slug": "vestido-isabel"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Yasmim",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -10,
        "descricao": "Sem zíper. Tecido malha premium",
        "imagem": "assets/imagens/produtos/vestido-yasmim-f53f0580eb1f.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Yasmim\",\"assets/imagens/produtos/vestido-yasmim-f53f0580eb1f.jpg\"]",
        "slug": "vestido-yasmim"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mariah",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": ["P","M","G","GG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -9,
        "descricao": "Sem zíper. Com elástico na cintura. Com faixa. Tecido viscose com fios de lurex",
        "imagem": "assets/imagens/produtos/vestido-mariah-ceb9d8a7061d.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Mariah\",\"assets/imagens/produtos/vestido-mariah-ceb9d8a7061d.jpg\"]",
        "slug": "vestido-mariah-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Tina",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -8,
        "descricao": "Com zíper. Com lastex no ombro. Com botões não funcionais. Com bordado. Tecido crepe pele de pêssego",
        "imagem": "assets/imagens/produtos/vestido-tina-4be54d33fb52.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Tina\",\"assets/imagens/produtos/vestido-tina-4be54d33fb52.jpg\"]",
        "slug": "vestido-tina"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Fernanda",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -7,
        "descricao": "Sem zíper. Com detalhes em gripir. Tecido chiffon estampado",
        "imagem": "assets/imagens/produtos/vestido-fernanda-7fa1badc301a.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Fernanda\",\"assets/imagens/produtos/vestido-fernanda-7fa1badc301a.jpg\"]",
        "slug": "vestido-fernanda-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Amanda",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 322.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -6,
        "descricao": "Sem zíper. Com lastex na cintura. Tecido jeans",
        "imagem": "assets/imagens/produtos/vestido-amanda-e87c9361cfaf.jpg",
        "identityKey": "produto:[\"Vestidos\",\"Vestido Amanda\",\"assets/imagens/produtos/vestido-amanda-e87c9361cfaf.jpg\"]",
        "slug": "vestido-amanda"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Pamela",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -5,
        "descricao": "Blusa. Com botões funcionais. Com elástico na cintura. Saia. Com zíper. Tecido alfaiataria marrant",
        "imagem": "assets/imagens/produtos/conjunto-pamela-fb0960f67f63.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Pamela\",\"assets/imagens/produtos/conjunto-pamela-fb0960f67f63.jpg\"]",
        "slug": "conjunto-pamela-2",
        "variantGroup": "visual-509ca5c6e2924599",
        "variacoes": [{"id":"v-db205e0816201089","nome":"Variação 1","imagem":"assets/imagens/produtos/conjunto-pamela-fb0960f67f63.jpg","tamanhos":["M","G","GG"],"codigoFornecedor":null,"precoRegular":455.81,"sourceIdentity":"ocorrencia:h.541ddc7c79674f6c_116:produto:1"},{"id":"v-19db217d4f140d51","nome":"Variação 2","imagem":"assets/imagens/produtos/conjunto-pamela-fe5a78811989.jpg","tamanhos":["M","GG","EXG"],"codigoFornecedor":null,"precoRegular":455.81,"sourceIdentity":"ocorrencia:h.541ddc7c79674f6c_118:produto:1"}]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Mikaelly",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -4,
        "descricao": "Blusa. Manga curta. Saia. Sem zíper. Com elástico. Tecido viscolycra premium",
        "imagem": "assets/imagens/produtos/conjunto-mikaelly-6c6fd8ab173b.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Mikaelly\",\"assets/imagens/produtos/conjunto-mikaelly-6c6fd8ab173b.jpg\"]",
        "slug": "conjunto-mikaelly",
        "variantGroup": "visual-ea7691030767cdd4",
        "variacoes": [{"id":"v-b2d5577cdd875979","nome":"Variação 1","imagem":"assets/imagens/produtos/conjunto-mikaelly-6c6fd8ab173b.jpg","tamanhos":["P","M","G","GG","EXG"],"codigoFornecedor":null,"precoRegular":303.81,"sourceIdentity":"ocorrencia:h.541ddc7c79674f6c_122:produto:1"},{"id":"v-994948dcf9377657","nome":"Variação 2","imagem":"assets/imagens/produtos/conjunto-mikaelly-7d3a2790d0b0.jpg","tamanhos":["P","EXG"],"codigoFornecedor":null,"precoRegular":303.81,"sourceIdentity":"ocorrencia:h.541ddc7c79674f6c_124:produto:1"}]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Dafne",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": ["M","GG","EXG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -3,
        "descricao": "Sem zíper. Com elástico na cintura. Tecido malha premium",
        "imagem": "assets/imagens/produtos/conjunto-dafne-231ab4b2a2e7.jpg",
        "identityKey": "produto:[\"Conjuntos\",\"Conjunto Dafne\",\"assets/imagens/produtos/conjunto-dafne-231ab4b2a2e7.jpg\"]",
        "slug": "conjunto-dafne"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Rafaela",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 246.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "ordemCatalogo": -1,
        "descricao": "Com zíper. Tecido renda chenille com elastano",
        "imagem": "assets/imagens/produtos/saia-rafaela-65c7afbfd293.png",
        "identityKey": "produto:[\"Saias\",\"Saia Rafaela\",\"assets/imagens/produtos/saia-rafaela-65c7afbfd293.png\"]",
        "slug": "saia-rafaela"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blazer Joyce",
        "identityKey": "variante:3e6c1b2e94bf065818bcbc2a",
        "slug": "blazer-joyce-3",
        "variantGroup": "visual-adcc987657cb9412",
        "codigoFornecedor": null,
        "categoria": "Blazers",
        "preco": null,
        "precoRegular": 303.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Botões funcionais. Tecido malha montaria",
        "imagem": "assets/imagens/produtos/blazer-joyce-5c9d46b6dc61.jpg"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Mayara",
        "identityKey": "variante:d1e400d2b33af48d7ef61a86",
        "slug": "conjunto-mayara-2",
        "variantGroup": "visual-740f15548e9d123d",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Camisa Manga curta C/ botões funcionais. C/ detalhes em amarração. Tecido crepe pele de pêssego. Saia C/ zíper Tecido alfaiataria",
        "imagem": "assets/imagens/produtos/conjunto-mayara-3aa7f0daf0a9.jpg"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Conjunto Laura",
        "identityKey": "variante:4128d5b3f9d0d5ed9fb7dfce",
        "slug": "conjunto-laura-2",
        "variantGroup": "visual-99950960cfe6f397",
        "codigoFornecedor": null,
        "categoria": "Conjuntos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": ["PP","P","GG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Cropped C/ botões funcionais. Saia C/ zíper Tecido Jeans",
        "imagem": "assets/imagens/produtos/conjunto-laura-ff4726abce69.jpg"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Telma Plus Size",
        "codigoFornecedor": "00179",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 123.31,
        "precoBlackFriday": null,
        "tamanhos": null,
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Tecido Malha Montaria Estampada",
        "imagem": "assets/imagens/produtos/saia-telma-plus-size-0bc449a674cb.png",
        "identityKey": "codigo:00179",
        "slug": "saia-telma-plus-size"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sabrina",
        "codigoFornecedor": "00165",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 138.51,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "imagem": "assets/imagens/produtos/saia-sabrina-d60d24e78651.jpg",
        "identityKey": "codigo:00165",
        "slug": "saia-sabrina-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Sandra",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "S/ zíper C/ lastex na cintura. Tecido sedinha estampada",
        "imagem": "assets/imagens/produtos/vestido-sandra-5fe152a651a9.jpg",
        "identityKey": "modelo:2bf8cc6eefba64eb84ed4819",
        "slug": "vestido-sandra-2",
        "variacoes": [
            {
                "id": "v-1958e48d497d44ab",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-sandra-5fe152a651a9.jpg",
                "tamanhos": [
                    "PP",
                    "P",
                    "M",
                    "G"
                ],
                "codigoFornecedor": null,
                "precoRegular": 379.81,
                "sourceIdentity": "ocorrencia:h.5b2b300aeff19fd9_52:produto:1"
            },
            {
                "id": "v-66e8ad508b65a4f5",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-sandra-2-variacao-2-b9b0309f369e.jpg",
                "tamanhos": [
                    "PP",
                    "P",
                    "M",
                    "G"
                ],
                "codigoFornecedor": null,
                "precoRegular": 379.81,
                "sourceIdentity": "ocorrencia:h.411cf8045b8521ee_15:produto:1"
            }
        ]
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Alice",
        "codigoFornecedor": "01438",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "com zíper / entremeios em renda. Tecido viscose maquinetada",
        "imagem": "assets/imagens/produtos/vestido-alice-93c5b929e094.jpg",
        "identityKey": "codigo:01438",
        "slug": "vestido-alice-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Elise",
        "codigoFornecedor": "01423",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper. Tecido Lese de Algodão",
        "imagem": "assets/imagens/produtos/vestido-elise-e98cb9ee6246.jpg",
        "identityKey": "codigo:01423",
        "slug": "vestido-elise-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ana Clara",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 281.01,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Tecido malha moletinho",
        "imagem": "assets/imagens/produtos/vestido-ana-clara-f35d66a7fc52.jpg",
        "identityKey": "modelo:e5c08cb4b10cdc7ed979ecd3",
        "slug": "vestido-ana-clara-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Núbia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "C/ botões funcionais nas mangas. Tecido crepe acetinado. *",
        "imagem": "assets/imagens/produtos/blusa-nubia-aa6547c62ea7.png",
        "identityKey": "modelo:f82b38602368f21c2a71b2c0",
        "slug": "blusa-nubia-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Ana",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 180.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Saia com zíper. Com bolsos. Tecido malha montaria",
        "imagem": "assets/imagens/produtos/saia-ana-ba4c5991e602.png",
        "identityKey": "modelo:732939218c29b1bf076d3831",
        "slug": "saia-ana-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sara",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "com zíper e lapelas. Tecido alfaiataria",
        "imagem": "assets/imagens/produtos/saia-sara-0a30c3fd6211.jpg",
        "identityKey": "modelo:898d7d1ff2dcb750322da026",
        "slug": "saia-sara-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Sara",
        "codigoFornecedor": "01340",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper / Detalhe nas laterais. Tecido Malha Montaria",
        "imagem": "assets/imagens/produtos/saia-sara-732870429aff.jpg",
        "identityKey": "codigo:01340",
        "slug": "saia-sara-3"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Melissa",
        "codigoFornecedor": "01426",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper / Acompanha Cinto. Tecido Crepe Alfaiataria",
        "imagem": "assets/imagens/produtos/saia-melissa-cd8d7d833087.jpg",
        "identityKey": "codigo:01426",
        "slug": "saia-melissa-2"
    },
    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Melinda",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper / botões não funcionais. Tecido malha montaria",
        "imagem": "assets/imagens/produtos/saia-melinda-99c5b14e3b4b.jpg",
        "identityKey": "modelo:3f4f8bfb3b4dc0b52816f1a2",
        "slug": "saia-melinda-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Raquel",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Vestido longo. Com zíper. Tecido crepe com elastano",
        "imagem": "assets/imagens/produtos/vestido-raquel-26c11e370fd7.png",
        "identityKey": "modelo:388e5e5bde03a76f888cb696",
        "slug": "vestido-raquel-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Camilly",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 436.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Vestido com zíper. Com botões não funcionais. Com cinto. Tecido crepe com elastano",
        "imagem": "assets/imagens/produtos/vestido-camilly-44e97f3529ef.png",
        "identityKey": "modelo:65ec1fb48cb03de57a9b2f04",
        "slug": "vestido-camilly-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Valentina",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": ["EXG"],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Sem zíper. Tecido renda chenille com elastano",
        "imagem": "assets/imagens/produtos/vestido-valentina-8fe056f582f7.jpg",
        "identityKey": "modelo:00c1167e77d1a0296198f058",
        "slug": "vestido-valentina-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Alexa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper. Com detalhes em gripir. Tecido sedinha estampada",
        "imagem": "assets/imagens/produtos/vestido-alexa-0007d3b6c0f4.jpg",
        "identityKey": "modelo:78c434321ae273c62941010a",
        "slug": "vestido-alexa-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Flora",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Vestido C/ zíper. C/ botões não funcionais. Tecido sedinha estampada",
        "imagem": "assets/imagens/produtos/vestido-flora-0677160d48b6.jpg",
        "identityKey": "modelo:5705b44b7785f565e38b8a01",
        "slug": "vestido-flora-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Leticia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "C/ faixa S/ zíper. Tecido tule de malha estampado",
        "imagem": "assets/imagens/produtos/vestido-leticia-010c9e435b80.jpg",
        "identityKey": "modelo:a03e33b7cc3c0c14d4207e42",
        "slug": "vestido-leticia-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Júlia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Vestido C/ elástico na cintura C/ faixa. C/ elastico no decote. Mangas c/ detalhes em amarração. Tecido chiffon",
        "imagem": "assets/imagens/produtos/vestido-julia-a14e77dfe0e0.jpg",
        "identityKey": "modelo:3a3f857a123ed145bef6059e",
        "slug": "vestido-julia-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Vera",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Sem zíper. Lastex na cintura atrás. Tecido chiffon trabalhado",
        "imagem": "assets/imagens/produtos/vestido-vera-8d65a4314148.jpg",
        "identityKey": "modelo:5cea980bad7befbc47131127",
        "slug": "vestido-vera-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Brenda",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 412.11,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Botões funcionais / com faixa / sem zíper. Tecido Crepe",
        "imagem": "assets/imagens/produtos/vestido-brenda-06875a82fbc1.jpg",
        "identityKey": "modelo:f9294e58c9ac34bec482edb9",
        "slug": "vestido-brenda-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Brenda",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 412.11,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Botões funcionais / com faixa / sem zíper. Tecido Crepe",
        "imagem": "assets/imagens/produtos/vestido-brenda-be3471407e39.jpg",
        "identityKey": "modelo:6d9d0d34b95046d592b57246",
        "slug": "vestido-brenda-3"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Raissa",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": null,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper / detalhes em gripir / faixa/ botões não funcionais. Tecido crepe c/ elastano",
        "imagem": "assets/imagens/produtos/vestido-raissa-45039cd25810.jpg",
        "identityKey": "modelo:e8b4b8000379b68cd882f71e",
        "slug": "vestido-raissa-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Ligia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper / botões não funcionais. Tecido algodão bordado",
        "imagem": "assets/imagens/produtos/vestido-ligia-28be1a99c1ea.jpg",
        "identityKey": "modelo:692bcd3920173f2372ca8a82",
        "slug": "vestido-ligia-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Mel",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 336.11,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "S/ zíper C/ elástico na cintura. Tecido crepe c/ elastano",
        "imagem": "assets/imagens/produtos/vestido-mel-3757dd20f941.jpg",
        "identityKey": "modelo:dfe6f41499c95a9098eed64d",
        "slug": "vestido-mel-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Milena",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Botão funcional atrás / sem zíper. Tecido chiffon trabalhado c/ fios de lurex",
        "imagem": "assets/imagens/produtos/vestido-milena-693365723185.jpg",
        "identityKey": "modelo:6930c224b6869e37e5f6600e",
        "slug": "vestido-milena-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cléo",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 360.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com zíper e fivela. Tecido Malha montaria / Chiffon",
        "imagem": "assets/imagens/produtos/vestido-cleo-0d1679e96255.jpg",
        "identityKey": "modelo:c8d32f846659c82217e575fc",
        "slug": "vestido-cleo-3"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cíntia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Sem zíper / lastex na cintura. Tecido crepe maquinetada",
        "imagem": "assets/imagens/produtos/vestido-cintia-69c580b5ba7e.jpg",
        "identityKey": "modelo:16c17dc876b224e11d721494",
        "slug": "vestido-cintia-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Amanda",
        "codigoFornecedor": "01203",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 161.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Tecido Cetim Acetinado",
        "imagem": "assets/imagens/produtos/blusa-amanda-9feae3d42e0a.jpg",
        "identityKey": "codigo:01203",
        "slug": "blusa-amanda-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Livia",
        "codigoFornecedor": "01282",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 142.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Tecido crepe pele de Pêssego",
        "imagem": "assets/imagens/produtos/blusa-livia-27bfd0f9b630.png",
        "identityKey": "codigo:01282",
        "slug": "blusa-livia-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Betânia",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "50"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Crepe pele de pêssego. *",
        "imagem": "assets/imagens/produtos/blusa-betania-0bc449a674cb.png",
        "identityKey": "modelo:c37d5c51c3f2bf97370456bb",
        "slug": "blusa-betania-2",
        "variacoes": [
            {
                "id": "v-e6704b9fd22ca467",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/blusa-betania-0bc449a674cb.png",
                "tamanhos": [
                    "50"
                ],
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.2503c9b21a5750cb_10:produto:1"
            },
            {
                "id": "v-9eef069527bd59d1",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/blusa-betania-2-variacao-2-96b64f08042f.png",
                "tamanhos": null,
                "codigoFornecedor": null,
                "precoRegular": 189.81,
                "sourceIdentity": "ocorrencia:h.2503c9b21a5750cb_27:produto:1"
            }
        ]
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Cíntia",
        "codigoFornecedor": "01166",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 417.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Botões não funcionais e sem zíper. Tecido Malha Premium",
        "imagem": "assets/imagens/produtos/vestido-cintia-417cdf19ab38.jpg",
        "identityKey": "codigo:01166",
        "slug": "vestido-cintia-3"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Lucila",
        "codigoFornecedor": "01214",
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 341.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "GG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Com faixa e zíper. Tecido Viscose Maquinetada",
        "imagem": "assets/imagens/produtos/vestido-lucila-3c6c7c590814.jpg",
        "identityKey": "codigo:01214",
        "slug": "vestido-lucila-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Joana",
        "codigoFornecedor": "00921",
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "G",
            "EXG"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Tecido Crepe",
        "imagem": "assets/imagens/produtos/saia-joana-089932f03901.jpg",
        "identityKey": "codigo:00921",
        "slug": "saia-joana-3"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Thaís",
        "codigoFornecedor": "00987",
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 151.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "M"
        ],
        "cores": null,
        "novidade": false,
        "blackFriday": false,
        "descricao": "Tecido Crepe Acetinado",
        "imagem": "assets/imagens/produtos/blusa-thais-3041bc93d926.jpg",
        "identityKey": "codigo:00987",
        "slug": "blusa-thais-2"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Carmita",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -112,
        "descricao": "Tecido renda chantilly. Aplicações em gripir. Sem zíper",
        "imagem": "assets/imagens/produtos/vestido-carmita-81477ad2e932.jpg",
        "identityKey": "modelo:eea5c86b9b9da8f85c34172a",
        "slug": "vestido-carmita"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Daniele",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 474.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -111,
        "descricao": "Com detalhes em gripir. Com zíper. Tecido lese de algodão",
        "imagem": "assets/imagens/produtos/vestido-daniele-00fe1cab112e.jpg",
        "identityKey": "modelo:cbab30bc0b6866572d85a5f3",
        "slug": "vestido-daniele"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Olivia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -110,
        "descricao": "Maxi Midi. Tecido chiffon com fios de lurex. Com faixa. Com elástico na cintura",
        "imagem": "assets/imagens/produtos/vestido-olivia-a05506a24c87.jpg",
        "identityKey": "modelo:9cf246eceacbde52834076f1",
        "slug": "vestido-olivia"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Letícia",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 455.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -109,
        "descricao": "Tecido crepe jacquard plissado. Gola laço. Elástico na cintura. Comprimento midi",
        "imagem": "assets/imagens/produtos/vestido-leticia-141ce808012a.jpg",
        "identityKey": "modelo:5a80c5e5eebd3ad8f2b78098",
        "slug": "vestido-leticia-3"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Laura",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 189.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -108,
        "descricao": "Tecido chiffon com aplicação de strass. *",
        "imagem": "assets/imagens/produtos/blusa-laura-22560271e10b.jpg",
        "identityKey": "modelo:25f5b1259a04fa0b1fbeb71a",
        "slug": "blusa-laura"
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Melania",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -106,
        "descricao": "Tecido malha viscolycra. Com elástico na cintura. Com cordão para amarração",
        "imagem": "assets/imagens/produtos/vestido-melania-73be67480894.jpg",
        "identityKey": "modelo:fa1e4c759e4cb786adecdaec",
        "slug": "vestido-melania",
        "variacoes": [
            {
                "id": "v-f1428a1d62034e61",
                "nome": "Variação 1",
                "imagem": "assets/imagens/produtos/vestido-melania-73be67480894.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 379.81,
                "sourceIdentity": "ocorrencia:h.649b991ff105533a_46:produto:1",
                "descricao": "Tecido malha viscolycra. Com elástico na cintura. Com cordão para amarração",
                "entregaRapida": false
            },
            {
                "id": "v-ee08155dfae710d7",
                "nome": "Variação 2",
                "imagem": "assets/imagens/produtos/vestido-melania-variacao-2-74d2708f90f9.jpg",
                "tamanhos": [
                    "P",
                    "M",
                    "G",
                    "GG",
                    "EXG"
                ],
                "codigoFornecedor": null,
                "precoRegular": 379.81,
                "sourceIdentity": "ocorrencia:h.649b991ff105533a_48:produto:1",
                "descricao": "Tecido malha viscolycra. Com elástico na cintura. Com cordão para amarração",
                "entregaRapida": false
            }
        ]
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Rebeca",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 142.31,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -105,
        "descricao": "Manga 3/4. Tecido crepe. Gola laço. *",
        "imagem": "assets/imagens/produtos/blusa-rebeca-saia-amelia-e2f05dfa87ea.jpg",
        "identityKey": "modelo:954ed43ce34789c13e402594",
        "slug": "blusa-rebeca",
        "imagemCompartilhada": true
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Amelia",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 227.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -104,
        "descricao": "Tecido renda sem elastano. Lastex atrás na cintura",
        "imagem": "assets/imagens/produtos/blusa-rebeca-saia-amelia-e2f05dfa87ea.jpg",
        "identityKey": "modelo:2542e8f9034e54b38bfa1f21",
        "slug": "saia-amelia",
        "imagemCompartilhada": true
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Blusa Deise",
        "codigoFornecedor": null,
        "categoria": "Blusas",
        "preco": null,
        "precoRegular": 170.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -102,
        "descricao": "Gola laço. Tecido chiffon com textura e fios de lurex. Manga curta. *",
        "imagem": "assets/imagens/produtos/blusa-deise-saia-deise-23c02b5f0abb.jpg",
        "identityKey": "modelo:46a820b386ca7d9d0f6b521c",
        "slug": "blusa-deise",
        "imagemCompartilhada": true
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Saia Deise",
        "codigoFornecedor": null,
        "categoria": "Saias",
        "preco": null,
        "precoRegular": 208.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "P",
            "M",
            "G",
            "GG",
            "EXG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -101,
        "descricao": "Tecido malha montaria. Com detalhe de lapela, fivela e botões. Com zíper",
        "imagem": "assets/imagens/produtos/blusa-deise-saia-deise-23c02b5f0abb.jpg",
        "identityKey": "modelo:b495506b27f91c5668343368",
        "slug": "saia-deise",
        "imagemCompartilhada": true
    },

    {
        "disponivel": true,
        "entregaRapida": false,
        "nome": "Vestido Bianca",
        "codigoFornecedor": null,
        "categoria": "Vestidos",
        "preco": null,
        "precoRegular": 379.81,
        "precoBlackFriday": null,
        "tamanhos": [
            "PP",
            "P",
            "M",
            "G",
            "GG"
        ],
        "cores": null,
        "novidade": true,
        "blackFriday": false,
        "ordemCatalogo": -100,
        "descricao": "Com zíper nas costas. Tecido jeans. Amarrações em laço. Saia com recortes e nesgas",
        "imagem": "assets/imagens/produtos/vestido-bianca-ca8019383e41.jpg",
        "identityKey": "modelo:d590aa66d2b2a18d9dd33cf3",
        "slug": "vestido-bianca-2"
    },
]

// Somente IDs e links retirados do catálogo; os dados de restauração ficam no histórico.
let produtosArquivados = [
    {
        "id": "codigo:01391",
        "slug": "vestido-gildete"
    },
    {
        "id": "codigo:01046",
        "slug": "vestido-aquila"
    },
    {
        "id": "codigo:01183",
        "slug": "vestido-compose-rafaela"
    },
    {
        "id": "codigo:01224",
        "slug": "vestido-hortencia"
    },
    {
        "id": "codigo:01174",
        "slug": "vestido-paloma"
    },
    {
        "id": "codigo:01285",
        "slug": "vestido-liliane"
    },
    {
        "id": "codigo:01345",
        "slug": "vestido-joyce"
    },
    {
        "id": "codigo:01271",
        "slug": "vestido-thereza"
    },
    {
        "id": "codigo:01192",
        "slug": "blusa-cristiane"
    },
    {
        "id": "codigo:00873",
        "slug": "blusa-paola"
    },
    {
        "id": "codigo:01157",
        "slug": "blusa-sol"
    },
    {
        "id": "codigo:00959",
        "slug": "blusa-ludmila"
    },
    {
        "id": "codigo:00028",
        "slug": "blusa-lucy"
    },
    {
        "id": "codigo:01146",
        "slug": "camisa-ludmila"
    },
    {
        "id": "codigo:01186",
        "slug": "jardineira-com-blusa-olivia"
    },
    {
        "id": "codigo:01209",
        "slug": "tubinho-laura"
    }
]

// Links e preferências antigos continuam apontando para a cor correspondente.
let produtosConsolidados = [
    {
        "id": "variante:529f5b4c055f2c789b7c7071",
        "slug": "conjunto-pamela-3",
        "produtoId": "produto:[\"Conjuntos\",\"Conjunto Pamela\",\"assets/imagens/produtos/conjunto-pamela-fb0960f67f63.jpg\"]",
        "variacaoId": "v-19db217d4f140d51"
    },
    {
        "id": "variante:569d31ca5ccd6d51d888c379",
        "slug": "conjunto-mikaelly-2",
        "produtoId": "produto:[\"Conjuntos\",\"Conjunto Mikaelly\",\"assets/imagens/produtos/conjunto-mikaelly-6c6fd8ab173b.jpg\"]",
        "variacaoId": "v-994948dcf9377657"
    },
    {
        "id": "variante:e0e09d09c2a06059529e128e",
        "slug": "conjunto-tamy-2",
        "produtoId": "produto:[\"Conjuntos\",\"Conjunto Tamy\",\"assets/imagens/produtos/conjunto-tamy.jpg\"]",
        "variacaoId": "v-deeb75842a6561a8"
    },
    {
        "id": "variante:127ddd4580021733b648f652",
        "slug": "blazer-joyce-2",
        "produtoId": "produto:[\"Blazers\",\"Blazer Joyce\",\"assets/imagens/produtos/blazer-joyce.png\"]",
        "variacaoId": "v-406661010b0852b6"
    }
]

/* 02. Configuração, índices e referências do DOM */

const WHATSAPP_NUMBER = '5511927322981'
const produtosPorLote = 24
const limiteRecentes = 8
const campanhaBlackFriday = {ativa: false, desconto: 15}
const categoriasDisponiveis = [...new Set(produtos.map(produto => produto.categoria))]
const tamanhosDisponiveis = [...new Set(produtos.flatMap(tamanhosDoModelo))].sort(ordenarTamanhos)
const consolidadosPorId = new Map(produtosConsolidados.map(alias => [alias.id, alias]))
const contagemCodigos = new Map()
produtos.forEach(produto => {
    if(produto.codigoFornecedor) contagemCodigos.set(produto.codigoFornecedor, (contagemCodigos.get(produto.codigoFornecedor) || 0) + 1)
})
const produtosPorId = new Map(produtos.map(produto => [identificarProduto(produto), produto]))
const campoBusca = document.querySelector('#busca')
const campoOrdem = document.querySelector('#ordenacao')
const campoOrdemPreco = document.querySelector('#ordenacao-preco')
const campoTamanho = document.querySelector('#filtro-tamanho')
const campoEntrega = document.querySelector('#filtro-disponibilidade')
const campoPreco = document.querySelector('#filtro-preco')
const painelCatalogo = document.querySelector('#painel-catalogo')
const botaoAbrirCatalogo = document.querySelector('#abrir-catalogo')
const dialogoEscolhas = document.querySelector('#dialogo-escolhas')
const dialogoDetalhe = document.querySelector('#dialogo-produto')

/* 03. Estado da aplicação */

let categoriaAtual
let textoBuscaAtual = ''
let tamanhoAtual = ''
let ordemAtual = 'original'
let somenteNovidadesAtual = false
let somenteBlackFridayAtual = false
let entregaAtual = ''
let faixaPrecoAtual = ''
let limiteVisivel = produtosPorLote
let sequenciaControles = 0
let armazenamentoDisponivel = true
let favoritos = validarFavoritos(lerPreferencia('evelinFavoritos'))
let sacola = validarSacola(lerPreferencia('evelinSacola'))
let recentes = validarRecentes(lerPreferencia('evelinRecentes'))
let painelEscolhas = ''
let focoAnterior
let focoDetalhe

/* 04. Utilidades, identidade e armazenamento local */

function identificarProduto(produto) {
    if(typeof produto.identityKey === 'string' && produto.identityKey.trim()) return produto.identityKey
    if(produto.codigoFornecedor && contagemCodigos.get(produto.codigoFornecedor) === 1) return 'codigo:' + produto.codigoFornecedor
    return 'produto:' + JSON.stringify([produto.categoria, produto.nome, produto.imagem])
}

function resolverProdutoId(id) {
    return consolidadosPorId.get(id)?.produtoId || id
}

function variacoesDoProduto(produto) {
    return Array.isArray(produto?.variacoes) ? produto.variacoes : []
}

function produtoDaVariacao(produto, id) {
    const variacoes = variacoesDoProduto(produto)
    const variacao = id ? variacoes.find(opcao => opcao.id === id) : variacoes[0]
    if(!variacao) return produto
    return {...produto, imagem: variacao.imagem || produto.imagem, tamanhos: variacao.tamanhos,
        codigoFornecedor: variacao.codigoFornecedor, precoRegular: variacao.precoRegular,
        descricao: Object.hasOwn(variacao, 'descricao') ? variacao.descricao : produto.descricao,
        entregaRapida: Object.hasOwn(variacao, 'entregaRapida') ? variacao.entregaRapida : produto.entregaRapida,
        variacaoId: variacao.id, corSelecionada: variacao.nome}
}

function tamanhosDoModelo(produto) {
    const opcoes = variacoesDoProduto(produto)
    return opcoes.length ? [...new Set(opcoes.flatMap(opcao => opcao.tamanhos || []))] : produto.tamanhos || []
}

function produtoDoItem(item) {
    return produtoDaVariacao(produtosPorId.get(item.id), item.variacaoId)
}

function dadosDaCor(produto) {
    return produto.variacaoId ? {variacaoId: produto.variacaoId, cor: produto.corSelecionada,
        preco: obterPrecos(produto)?.atual ?? null, imagem: produto.imagem} : {}
}

function atualizarVariacaoDoCard(card, variacaoId) {
    const base = produtosPorId.get(card.dataset.produto)
    if(!variacoesDoProduto(base).some(opcao => opcao.id === variacaoId)) return
    const produto = produtoDaVariacao(base, variacaoId)
    const seletor = card.querySelector('.tamanho-sacola')
    const tamanhoAnterior = seletor.value
    card.dataset.variacao = variacaoId
    const imagem = card.querySelector('.area-imagem-produto img')
    imagem.src = produto.imagem
    imagem.alt = produto.nome + ' — ' + produto.corSelecionada
    card.querySelector('.tamanhos-produto').textContent = produto.tamanhos === null ? 'Tamanhos: consultar' : 'Tamanhos: ' + produto.tamanhos.join(', ')
    seletor.replaceChildren(new Option(produto.tamanhos === null ? 'Consultar tamanho' : 'Escolha o tamanho', ''))
    seletor.disabled = produto.tamanhos === null || !estaDisponivel(produto)
    seletor.required = produto.tamanhos !== null
    produto.tamanhos?.forEach(tamanho => seletor.add(new Option(tamanho, tamanho)))
    if(produto.tamanhos?.includes(tamanhoAnterior)) seletor.value = tamanhoAnterior
    card.querySelector('.preco').replaceWith(criarPreco(produto))
    const descricao = card.querySelector('.descricao-produto')
    if(descricao) descricao.textContent = produto.descricao || ''
    card.classList.toggle('produto-entrega-rapida', temEntregaRapida(produto))
    const etiquetas = card.querySelector('.etiquetas-produto')
    const entrega = etiquetas.querySelector('.etiqueta-entrega-rapida')
    if(!temEntregaRapida(produto)) entrega?.remove()
    else if(!entrega){
        const selo = document.createElement('span')
        selo.className = 'etiqueta-entrega-rapida'
        selo.textContent = 'ENTREGA RÁPIDA'
        etiquetas.prepend(selo)
    }
    card.querySelectorAll('[data-acao="variacao"]').forEach(botao => botao.setAttribute('aria-pressed', String(botao.dataset.variacao === variacaoId)))
    card.querySelector('.botao-whatsapp').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(criarMensagem(produto, seletor.value || null))
    sincronizarChipsTamanho(card)
    avisarPreferencia(produto.corSelecionada + ' selecionada. ' + (produto.tamanhos === null ? 'Consulte os tamanhos.' : 'Tamanhos: ' + produto.tamanhos.join(', ') + '.'))
}

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
}

function ordenarTamanhos(a, b) {
    // Esta lista define só a precedência; as opções vêm exclusivamente dos produtos.
    const grade = ['PP', 'P', 'M', 'G', 'GG', 'EXG']
    const grupo = tamanho => grade.includes(tamanho) ? 0 : /^\d+$/.test(tamanho) ? 1 : 2
    const diferenca = grupo(a) - grupo(b)
    if(diferenca) return diferenca
    if(grupo(a) === 0) return grade.indexOf(a) - grade.indexOf(b)
    if(grupo(a) === 1) return Number(a) - Number(b) || a.localeCompare(b, 'pt-BR')
    return a.localeCompare(b, 'pt-BR', {numeric: true})
}

function formatarPreco(preco) {

    return preco
        .toFixed(2)
        .replace('.', ',')
}

function estaDisponivel(produto) {
    // A permissão de compra é independente do benefício de entrega.
    return produto?.disponivel === true
}

function temEntregaRapida(produto) {
    return produto?.entregaRapida === true
}

function obterPrecos(produto) {
    produto = produtoDaVariacao(produto, produto?.variacaoId)
    if(!produto) return null
    if(!Number.isFinite(produto.precoRegular) || produto.precoRegular <= 0) return null
    const regular = Math.round(produto.precoRegular * 100)
    // As duas coleções mais recentes ficam fora da campanha, mesmo com preço confirmado.
    const oferta = Math.round(regular * (100 - campanhaBlackFriday.desconto) / 100)
    const promocional = campanhaBlackFriday.ativa && produto.blackFriday !== false && produto.novidade !== true && oferta > 0 && oferta < regular ? oferta : null
    return {regular, promocional, atual: promocional ?? regular}
}

function participaDaBlackFriday(produto) {
    // Coleções recentes excluídas da campanha exibem somente o preço regular.
    return obterPrecos(produto)?.promocional != null
}

function moeda(centavos) {
    return (centavos / 100).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
}

function criarPreco(produto) {
    const area = document.createElement('div')
    area.className = 'preco'
    const valores = obterPrecos(produto)
    if(!valores){
        area.textContent = 'Consultar preço'
    } else if(valores.promocional !== null){
        const regular = document.createElement('del')
        regular.className = 'preco-regular'
        regular.setAttribute('aria-label', 'Preço regular: ' + moeda(valores.regular))
        regular.textContent = moeda(valores.regular)
        const promocional = document.createElement('strong')
        promocional.className = 'preco-promocional'
        promocional.setAttribute('aria-label', 'Preço Black Friday: ' + moeda(valores.promocional))
        promocional.textContent = moeda(valores.promocional)
        const desconto = document.createElement('span')
        desconto.className = 'desconto-black-friday'
        desconto.textContent = campanhaBlackFriday.desconto + '% OFF'
        area.append(regular, promocional, desconto)
    } else {
        area.textContent = moeda(valores.regular)
    }
    return area
}

function resumirSacola(itens = sacola) {
    let total = 0
    let consultar = 0
    let indisponiveis = 0
    itens.forEach(item => {
        const produto = produtoDoItem(item)
        if(!produto || !estaDisponivel(produto)){ indisponiveis += item.quantidade; return }
        const valores = obterPrecos(produto)
        if(valores) total += valores.atual * item.quantidade
        else consultar += item.quantidade
    })
    return {total, consultar, indisponiveis}
}

function tamanhoValido(produto, tamanho) {
    return produto.tamanhos === null ? tamanho === null : typeof tamanho === 'string' && produto.tamanhos.includes(tamanho)
}

function lerPreferencia(chave) {
    try {
        const dados = JSON.parse(localStorage.getItem(chave) || '[]')
        return Array.isArray(dados) ? dados : []
    } catch {
        // JSON inválido ou armazenamento bloqueado não impede o catálogo de funcionar.
        return []
    }
}

function salvarPreferencia(chave, dados) {
    try {
        localStorage.setItem(chave, JSON.stringify(dados))
        armazenamentoDisponivel = true
    } catch {
        armazenamentoDisponivel = false
        avisarPreferencia('Não foi possível salvar no navegador. Suas escolhas serão mantidas nesta sessão.')
    }
}

function avisarPreferencia(texto) {
    const status = document.querySelector('#status-preferencias')
    const statusPainel = document.querySelector(dialogoDetalhe.open ? '#status-detalhe' : '#status-painel-escolhas')
    status.textContent = texto
    statusPainel.textContent = texto
    clearTimeout(avisarPreferencia.temporizador)
    avisarPreferencia.temporizador = setTimeout(() => { status.textContent = ''; statusPainel.textContent = '' }, 6000)
}

/* 05. Cards e renderização de produtos */

function criarCard(produto, emDetalhe = false, variacaoId = null) {

    if(!emDetalhe && !variacaoId && tamanhoAtual && tamanhoAtual !== 'consultar'){
        variacaoId = variacoesDoProduto(produto).find(opcao => opcao.tamanhos?.includes(tamanhoAtual))?.id || null
    }
    produto = produtoDaVariacao(produto, variacaoId)

    let card = document.createElement('article')
    card.className = 'produto'
    card.dataset.produto = identificarProduto(produto)
    if(produto.variacaoId) card.dataset.variacao = produto.variacaoId

    const disponivel = estaDisponivel(produto)
    card.classList.toggle('produto-indisponivel', !disponivel)
    card.classList.toggle('produto-entrega-rapida', temEntregaRapida(produto))
    const etiquetas = document.createElement('div')
    etiquetas.className = 'etiquetas-produto'
    const estados = []
    if(temEntregaRapida(produto)) estados.push(['etiqueta-entrega-rapida', 'ENTREGA RÁPIDA'])
    if(produto.novidade === true) estados.push(['etiqueta-novo', 'NOVO'])
    if(participaDaBlackFriday(produto)) estados.push(['etiqueta-black-friday', 'BLACK FRIDAY'])
    estados.forEach(([classe, texto]) => {
        const etiqueta = document.createElement('span')
        etiqueta.className = classe
        etiqueta.textContent = texto
        etiquetas.appendChild(etiqueta)
    })
    card.appendChild(etiquetas)

    let areaImagem = document.createElement('div')
    areaImagem.className = 'area-imagem-produto'

    let imagem = document.createElement('img')
    imagem.src = produto.imagem
    imagem.alt = produto.nome + (produto.corSelecionada ? ' — ' + produto.corSelecionada : '')
    imagem.loading = 'lazy'
    imagem.decoding = 'async'

    areaImagem.appendChild(imagem)

    let nome = document.createElement('h3')
    nome.textContent = produto.nome

    let categoriaP = document.createElement('p')
    categoriaP.className = 'categoria-produto'
    categoriaP.textContent = produto.categoria

    let tamanhos = document.createElement('p')
    tamanhos.className = 'tamanhos-produto'

    if(produto.tamanhos === null){

        tamanhos.textContent =
            'Tamanhos: consultar'

    } else {

        tamanhos.textContent =
            `Tamanhos: ${produto.tamanhos.join(', ')}`
    }

    const preco = criarPreco(produto)

    let whatsapp = document.createElement('a')

    whatsapp.target = '_blank'
    whatsapp.rel = 'noopener noreferrer'

    whatsapp.className = 'botao-whatsapp'

    whatsapp.textContent =
        'Pedir pelo WhatsApp'

    let mensagem =
        criarMensagem(produto)

    let mensagemCodificada =
        encodeURIComponent(mensagem)

    whatsapp.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${mensagemCodificada}`
    if(!disponivel){
        whatsapp.removeAttribute('href')
        whatsapp.setAttribute('aria-disabled', 'true')
        whatsapp.textContent = 'Pedido bloqueado'
    }

    const abrirDetalhe = document.createElement('button')
    abrirDetalhe.type = 'button'
    abrirDetalhe.className = 'abrir-detalhe'
    abrirDetalhe.dataset.acao = 'detalhe'
    abrirDetalhe.dataset.produto = card.dataset.produto
    abrirDetalhe.setAttribute('aria-label', 'Ver detalhes de ' + produto.nome)
    abrirDetalhe.appendChild(areaImagem)
    card.appendChild(abrirDetalhe)

    const titulo = document.createElement('div')
    titulo.className = 'titulo-produto'
    const favorito = document.createElement('button')
    favorito.type = 'button'
    favorito.className = 'favoritar-produto'
    favorito.dataset.acao = 'favorito'
    favorito.dataset.produto = card.dataset.produto
    atualizarBotaoFavorito(favorito, produto)
    titulo.append(nome, favorito)
    card.appendChild(titulo)

    card.appendChild(categoriaP)

    card.appendChild(preco)
    const variacoes = variacoesDoProduto(produto)
    if(emDetalhe && variacoes.length > 1){
        const cores = document.createElement('fieldset')
        cores.className = 'variacoes-produto'
        const legenda = document.createElement('legend')
        legenda.textContent = variacoes.some(opcao => opcao.subgrupoTecnico) ? 'Versão / Apresentação' : 'Cor / Estampa'
        cores.appendChild(legenda)
        variacoes.forEach(opcao => {
            const botao = document.createElement('button')
            botao.type = 'button'
            botao.dataset.acao = 'variacao'
            botao.dataset.variacao = opcao.id
            botao.setAttribute('aria-pressed', String(opcao.id === produto.variacaoId))
            if(opcao.imagem){
                const miniatura = document.createElement('img')
                miniatura.src = opcao.imagem
                miniatura.alt = ''
                miniatura.loading = 'lazy'
                botao.appendChild(miniatura)
            }
            const texto = document.createElement('span')
            texto.textContent = opcao.nome
            botao.appendChild(texto)
            cores.appendChild(botao)
        })
        card.appendChild(cores)
    } else if(!emDetalhe && variacoes.length > 1){
        const verCores = document.createElement('button')
        verCores.type = 'button'
        verCores.className = 'ver-variacoes'
        verCores.dataset.acao = 'detalhe'
        verCores.dataset.produto = card.dataset.produto
        verCores.textContent = 'Ver ' + variacoes.length + ' variações'
        card.appendChild(verCores)
    }

    card.appendChild(tamanhos)

    if(emDetalhe && typeof produto.descricao === 'string' && produto.descricao.trim()){
        const descricao = document.createElement('p')
        descricao.className = 'descricao-produto'
        descricao.textContent = produto.descricao
        card.appendChild(descricao)
    }


    const escolha = document.createElement('div')
    escolha.className = 'escolha-tamanho'
    const label = document.createElement('label')
    const seletor = document.createElement('select')
    seletor.id = 'tamanho-produto-' + (++sequenciaControles)
    label.htmlFor = seletor.id
    label.textContent = 'Tamanho para a sacola'
    seletor.className = 'tamanho-sacola'
    const consulta = produto.tamanhos === null
    seletor.add(new Option(consulta ? 'Consultar tamanho' : 'Escolha o tamanho', ''))
    seletor.disabled = consulta || !disponivel
    seletor.required = !consulta
    if(!consulta) produto.tamanhos.forEach(tamanho => seletor.add(new Option(tamanho, tamanho)))
    const adicionar = document.createElement('button')
    adicionar.type = 'button'
    adicionar.className = 'adicionar-sacola'
    adicionar.disabled = !disponivel
    adicionar.dataset.acao = 'adicionar-sacola'
    adicionar.textContent = 'Adicionar à sacola'
    adicionar.setAttribute('aria-label', 'Adicionar ' + produto.nome + ' à sacola')
    escolha.append(label, seletor)
    if(emDetalhe){
        const chips = document.createElement("div")
        chips.className = "chips-tamanho"
        chips.setAttribute("role", "group")
        chips.setAttribute("aria-label", "Escolher tamanho")
        escolha.appendChild(chips)
        const quantidade = document.createElement("div")
        quantidade.className = "quantidade-produto"
        quantidade.innerHTML = '<button type="button" data-quantidade="-1" aria-label="Diminuir quantidade">−</button><label>Quantidade <input type="number" min="1" max="99" value="1" aria-label="Quantidade da peça"></label><button type="button" data-quantidade="1" aria-label="Aumentar quantidade">+</button>'
        escolha.appendChild(quantidade)
    }
    escolha.appendChild(adicionar)
    card.appendChild(escolha)

    const acoes = document.createElement('div')
    acoes.className = 'acoes-secundarias'
    const compartilhar = document.createElement('button')
    compartilhar.type = 'button'
    compartilhar.dataset.acao = 'compartilhar'
    compartilhar.dataset.produto = card.dataset.produto
    compartilhar.textContent = 'Compartilhar'
    compartilhar.setAttribute('aria-label', 'Compartilhar ' + produto.nome)
    acoes.appendChild(whatsapp)
    acoes.appendChild(compartilhar)
    card.appendChild(acoes)

    if(emDetalhe) sincronizarChipsTamanho(card)
    return card
}

function renderizarProdutos(area, lista) {
    area.replaceChildren()
    if(lista.length === 0){
        const mensagem = document.createElement('p')
        mensagem.className = 'mensagem-vazia'
        mensagem.textContent = 'Nenhum produto encontrado. Tente outro nome ou categoria.'
        const limpar = document.createElement('button')
        limpar.type = 'button'; limpar.textContent = 'Limpar filtros'; limpar.addEventListener('click', mostrarTodos)
        mensagem.appendChild(limpar)
        area.appendChild(mensagem)
        return
    }
    const fragmento = document.createDocumentFragment()
    lista.forEach(produto => fragmento.appendChild(criarCard(produto)))
    area.appendChild(fragmento)
}

/* 06. Catálogo, busca, categorias, filtros e ordenação */

function selecionarProdutos(categoria, textoBusca = '', somenteNovidades = false, tamanho = '', somenteBlackFriday = false, entrega = '', faixaPreco = '') {
    const termos = normalizarTexto(textoBusca).split(/\s+/).filter(Boolean)
    return produtos.filter(produto => {
        if(somenteNovidades && produto.novidade !== true) return false
        if(somenteBlackFriday && !participaDaBlackFriday(produto)) return false
        if(categoria && produto.categoria !== categoria) return false
        if(entrega === 'entrega-rapida' && !temEntregaRapida(produto)) return false
        if(entrega === 'sem-entrega-rapida' && temEntregaRapida(produto)) return false
        const preco = obterPrecos(produto)?.atual ?? null
        if(faixaPreco === 'consultar' && preco !== null) return false
        if(faixaPreco && faixaPreco !== 'consultar'){
            if(preco === null) return false
            if(faixaPreco === 'ate-200' && preco > 20000) return false
            if(faixaPreco === '200-400' && (preco <= 20000 || preco > 40000)) return false
            if(faixaPreco === 'acima-400' && preco <= 40000) return false
        }
        if(tamanho === 'consultar'){
            if(variacoesDoProduto(produto).length ? !produto.variacoes.some(opcao => opcao.tamanhos === null) : produto.tamanhos !== null) return false
        } else if(tamanho && !tamanhosDoModelo(produto).includes(tamanho)) return false
        const palavras = normalizarTexto(produto.nome + ' ' + produto.categoria).split(/\s+/)
        return termos.every(termo => palavras.some(palavra => palavra.startsWith(termo)))
    })
}

function ordenarProdutos(lista, ordem = ordemAtual) {
    if(ordem === 'original') return lista
    return [...lista].sort((a, b) => {
        if(ordem === 'preco-menor' || ordem === 'preco-maior'){
            const pa = obterPrecos(a)?.atual ?? null, pb = obterPrecos(b)?.atual ?? null
            // Consultar preço sempre vem depois das peças com preço, nas duas ordens.
            if(pa === null || pb === null) return pa === pb ? a.nome.localeCompare(b.nome, 'pt-BR') : pa === null ? 1 : -1
            return (ordem === 'preco-menor' ? pa - pb : pb - pa) || a.nome.localeCompare(b.nome, 'pt-BR')
        }
        return (ordem === 'za' ? -1 : 1) * a.nome.localeCompare(b.nome, 'pt-BR')
    })
}

function atualizarFiltrosCatalogo() {
    const entregaRapida = produtos.filter(temEntregaRapida).length
    campoEntrega.options[0].textContent = `Todos os produtos (${produtos.length})`
    campoEntrega.options[1].textContent = `Entrega rápida (${entregaRapida})`
    campoEntrega.options[2].textContent = `Outros produtos (${produtos.length - entregaRapida})`
    const semCategoria = selecionarProdutos(undefined, textoBuscaAtual, somenteNovidadesAtual, tamanhoAtual, somenteBlackFridayAtual, entregaAtual, faixaPrecoAtual)
    document.querySelectorAll('#filtros-categorias button').forEach(botao => {
        const categoria = botao.dataset.categoria
        const total = semCategoria.filter(p => !categoria || p.categoria === categoria).length
        botao.textContent = `${categoria || 'Todas'} (${total})`
    })
    const area = document.querySelector('#filtros-ativos')
    area.replaceChildren()
    const filtros = [
        ['categoria', categoriaAtual], ['busca', textoBuscaAtual && 'Busca: ' + textoBuscaAtual],
        ['tamanho', tamanhoAtual && 'Tamanho: ' + (tamanhoAtual === 'consultar' ? 'Consultar' : tamanhoAtual)],
        ['entrega', entregaAtual && (entregaAtual === 'entrega-rapida' ? 'Entrega rápida' : 'Outros produtos')],
        ['preco', faixaPrecoAtual && campoPreco.selectedOptions[0].textContent],
        ['novidades', somenteNovidadesAtual && 'Novidades'], ['black-friday', somenteBlackFridayAtual && 'Black Friday']
    ]
    filtros.filter(([,rotulo]) => rotulo).forEach(([tipo, rotulo]) => {
        const botao = document.createElement('button')
        botao.type = 'button'
        botao.dataset.removerFiltro = tipo
        botao.textContent = rotulo + ' ×'
        botao.setAttribute('aria-label', 'Remover filtro: ' + rotulo)
        area.appendChild(botao)
    })
    area.hidden = area.childElementCount === 0
    const base = selecionarProdutos(categoriaAtual, textoBuscaAtual, false, tamanhoAtual, false, entregaAtual, faixaPrecoAtual)
    document.querySelector('#contagem-novidades').textContent = `Novidades (${base.filter(p => p.novidade && (!somenteBlackFridayAtual || participaDaBlackFriday(p))).length})`
    document.querySelector('#contagem-black-friday').textContent = `Black Friday · 15% OFF (${base.filter(p => participaDaBlackFriday(p) && (!somenteNovidadesAtual || p.novidade)).length})`
}

function atualizarQuantidade(quantidade) {
    document.querySelector('#quantidade-produtos').textContent =
        quantidade === 1 ? '1 produto encontrado' : `${quantidade} produtos encontrados`
}

function mostrarProdutos(reiniciar = true) {
    if(reiniciar) limiteVisivel = produtosPorLote
    const lista = ordenarProdutos(selecionarProdutos(categoriaAtual, textoBuscaAtual, somenteNovidadesAtual, tamanhoAtual, somenteBlackFridayAtual, entregaAtual, faixaPrecoAtual))
    const area = document.querySelector('#produtos-catalogo')
    const exibidos = lista.slice(0, limiteVisivel)
    if(reiniciar){
        renderizarProdutos(area, exibidos)
    } else {
        const inicio = area.querySelectorAll('.produto').length
        const fragmento = document.createDocumentFragment()
        exibidos.slice(inicio).forEach(produto => fragmento.appendChild(criarCard(produto)))
        area.appendChild(fragmento)
    }
    atualizarQuantidade(lista.length)
    atualizarFiltrosCatalogo()
    document.querySelector('#quantidade-exibida').textContent =
        `${exibidos.length} ${exibidos.length === 1 ? 'produto exibido' : 'produtos exibidos'}`
    document.querySelector('#ver-mais-produtos').hidden = exibidos.length >= lista.length
    document.querySelectorAll('[data-categoria]').forEach(botao => {
        const ativo = (botao.dataset.categoria || undefined) === categoriaAtual
        botao.classList.toggle('ativa', ativo)
        botao.setAttribute('aria-pressed', String(ativo))
    })
}

function abrirCatalogo(rolar = true) {
    painelCatalogo.hidden = false
    botaoAbrirCatalogo.hidden = true
    botaoAbrirCatalogo.setAttribute('aria-expanded', 'true')
    mostrarProdutos()
    if(rolar) document.querySelector('#catalogo').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
}

function mostrarTodos() {
    categoriaAtual = undefined
    textoBuscaAtual = ''
    tamanhoAtual = ''
    ordemAtual = 'original'
    somenteNovidadesAtual = false
    somenteBlackFridayAtual = false
    entregaAtual = ''
    faixaPrecoAtual = ''
    campoEntrega.value = ''
    campoPreco.value = ''
    document.querySelector('#filtro-novidades').checked = false
    document.querySelector('#filtro-black-friday').checked = false
    campoBusca.value = ''
    campoTamanho.value = ''
    campoOrdem.value = 'original'
    campoOrdemPreco.value = ''
    abrirCatalogo()
}

function clicar(categoria) {
    categoriaAtual = categoria
    abrirCatalogo()
}

function criarBotaoFiltro(categoria, titulo) {
    const botao = document.createElement('button')
    botao.type = 'button'
    botao.dataset.categoria = categoria || ''
    botao.textContent = titulo
    botao.setAttribute('aria-pressed', String(!categoria))
    botao.addEventListener('click', () => clicar(categoria))
    return botao
}

function criarCategorias() {
    const filtros = document.querySelector('#filtros-categorias')
    filtros.appendChild(criarBotaoFiltro(undefined, 'Todas'))
    const area = document.querySelector('.categorias')
    const capasAtuais = {
        Vestidos: 'assets/imagens/produtos/vestido-mariana.jpg',
        Blusas: 'assets/imagens/produtos/blusa-jessica.png',
        Saias: 'assets/imagens/produtos/saia-andreia.png'
    }
    categoriasDisponiveis.forEach(categoria => {
        const colecao = selecionarProdutos(categoria)
        filtros.appendChild(criarBotaoFiltro(categoria, categoria))
        const botao = criarBotaoFiltro(categoria, '')
        botao.className = 'categoria'
        botao.style.backgroundImage = `url("${capasAtuais[categoria] || colecao[0].imagem}")`
        const overlay = document.createElement('span')
        overlay.className = 'categoria-overlay'
        const titulo = document.createElement('span')
        titulo.className = 'categoria-titulo'
        titulo.textContent = categoria
        const quantidade = document.createElement('span')
        quantidade.textContent = `${colecao.length} ${colecao.length === 1 ? 'peça' : 'peças'}`
        overlay.append(titulo, quantidade)
        botao.appendChild(overlay)
        area.appendChild(botao)
    })
}

/* 07. Favoritos e contadores das escolhas */

function validarFavoritos(dados) {
    return new Set(dados.filter(id => typeof id === 'string').map(resolverProdutoId).filter(id => produtosPorId.has(id)))
}

function atualizarBotaoFavorito(botao, produto) {
    const marcado = favoritos.has(identificarProduto(produto))
    botao.textContent = marcado ? '♥' : '♡'
    botao.setAttribute('aria-pressed', String(marcado))
    botao.setAttribute('aria-label', (marcado ? 'Remover ' : 'Adicionar ') + produto.nome + (marcado ? ' dos favoritos' : ' aos favoritos'))
}

function atualizarContadoresEscolhas() {
    const quantidadeSacola = sacola.reduce((total, item) => total + item.quantidade, 0)
    document.querySelector('#contador-favoritos').textContent = favoritos.size
    document.querySelector('#contador-sacola').textContent = quantidadeSacola
    document.querySelector('#abrir-favoritos').setAttribute('aria-label', 'Abrir favoritos: ' + favoritos.size + (favoritos.size === 1 ? ' peça salva' : ' peças salvas'))
    document.querySelector('#abrir-sacola').setAttribute('aria-label', 'Abrir sacola de orçamento: ' + quantidadeSacola + (quantidadeSacola === 1 ? ' peça' : ' peças'))
    document.querySelectorAll('[data-acao="favorito"]').forEach(botao => {
        const produto = produtosPorId.get(botao.dataset.produto)
        if(produto) atualizarBotaoFavorito(botao, produto)
    })
}

/* 08. Sacola e painel compartilhado das escolhas */

function validarSacola(dados) {
    const validos = []
    dados.forEach(item => {
        if(!item || typeof item !== 'object' || Array.isArray(item)) return
        const alias = consolidadosPorId.get(item.id)
        const id = resolverProdutoId(item.id)
        const base = produtosPorId.get(id)
        if(!base || !Number.isSafeInteger(item.quantidade) || item.quantidade < 1) return
        const variacaoId = alias?.variacaoId || item.variacaoId
        if(variacaoId && !variacoesDoProduto(base).some(opcao => opcao.id === variacaoId)) return
        const produto = produtoDaVariacao(base, variacaoId)
        const valido = tamanhoValido(produto, item.tamanho)
        // Uma grade antiga não vira disponibilidade atual: manter a peça como consulta.
        if(!valido && !produto.variacaoId) return
        const tamanho = valido ? item.tamanho : null
        const consulta = !valido || item.consultarTamanho === true
        const entrada = {id, tamanho, quantidade: item.quantidade, ...dadosDaCor(produto),
            ...(consulta ? {consultarTamanho: true} : {})}
        const anterior = validos.find(outra => outra.id === id && outra.tamanho === tamanho && outra.variacaoId === entrada.variacaoId)
        if(anterior){
            const total = anterior.quantidade + item.quantidade
            if(Number.isSafeInteger(total)) anterior.quantidade = total
        } else validos.push(entrada)
    })
    return validos
}

function botaoItem(texto, acao, indice, label) {
    const botao = document.createElement('button')
    botao.type = 'button'
    botao.textContent = texto
    botao.dataset.acao = acao
    botao.dataset.item = indice
    botao.setAttribute('aria-label', label)
    return botao
}

function estadoVazioEscolhas(texto) {
    const mensagem = document.createElement('p')
    mensagem.className = 'mensagem-vazia'
    mensagem.textContent = texto
    return mensagem
}

function renderizarEscolhas() {
    const area = document.querySelector('#conteudo-escolhas')
    const ativo = document.activeElement
    const acaoAnterior = ativo?.dataset.acao
    const indiceAnterior = ativo?.dataset.item
    const produtoAnterior = ativo?.dataset.produto
    const estavaNoConteudo = area.contains(ativo)
    area.replaceChildren()
    const orcamento = document.querySelector('#whatsapp-sacola')
    orcamento.hidden = painelEscolhas !== 'sacola' || sacola.length === 0
    orcamento.removeAttribute('href')
    if(painelEscolhas === 'favoritos'){
        area.className = 'produtos favoritos-produtos'
        const lista = produtos.filter(produto => favoritos.has(identificarProduto(produto)))
        if(lista.length) lista.forEach(produto => area.appendChild(criarCard(produto)))
        else area.appendChild(estadoVazioEscolhas('Você ainda não salvou nenhuma peça.'))
    } else {
        area.className = 'itens-sacola'
        if(sacola.length === 0) area.appendChild(estadoVazioEscolhas('Sua sacola está vazia. Escolha um tamanho e adicione suas peças favoritas para consultar um orçamento.'))
        sacola.forEach((item, indice) => {
            const produto = produtoDoItem(item)
            const linha = document.createElement('article')
            linha.className = 'item-sacola'
            const imagem = document.createElement('img')
            imagem.src = produto.imagem
            imagem.alt = produto.nome + (item.cor ? ' — ' + item.cor : '')
            imagem.loading = 'lazy'
            const detalhes = document.createElement('div')
            const nome = document.createElement('h3')
            nome.textContent = produto.nome
            const descricao = document.createElement('p')
            descricao.textContent = produto.categoria + (item.cor ? ' · Cor: ' + item.cor : '') + ' · ' + (item.tamanho === null ? 'Tamanho a consultar' : 'Tamanho ' + item.tamanho)
            const disponivel = estaDisponivel(produto)
            const valores = obterPrecos(produto)
            const subtotal = document.createElement('p')
            subtotal.className = 'subtotal-sacola'
            subtotal.textContent = !disponivel ? 'Remova esta peça da sacola para continuar o pedido.' : valores
                ? (valores.promocional !== null ? 'Black Friday · ' : '') + moeda(valores.atual) + ' cada · Subtotal: ' + moeda(valores.atual * item.quantidade)
                : 'Consultar preço'
            const quantidade = document.createElement('div')
            quantidade.className = 'quantidade-sacola'
            const menos = botaoItem('−', 'diminuir', indice, 'Diminuir quantidade de ' + produto.nome)
            menos.disabled = item.quantidade === 1 || !disponivel
            const valor = document.createElement('span')
            valor.textContent = 'Quantidade: ' + item.quantidade
            const mais = botaoItem('+', 'aumentar', indice, 'Aumentar quantidade de ' + produto.nome)
            mais.disabled = !disponivel
            quantidade.append(menos, valor, mais)
            detalhes.append(nome, descricao, criarPreco(produto), subtotal, quantidade, botaoItem('Remover', 'remover-item', indice, 'Remover ' + produto.nome + ' da sacola'))
            linha.append(imagem, detalhes)
            area.appendChild(linha)
        })
        if(sacola.length){
            const resumo = resumirSacola()
            const total = document.createElement('p')
            total.className = 'total-sacola'
            total.textContent = (resumo.consultar || resumo.indisponiveis ? 'Subtotal das peças com preço confirmado: ' : 'Total das peças: ') + moeda(resumo.total)
            if(resumo.consultar) total.textContent += ' · ' + resumo.consultar + ' peça(s) com preço a consultar, não incluídas no subtotal.'
            if(resumo.indisponiveis) total.textContent += ' · Remova as peças fora de venda para solicitar o orçamento.'
            area.appendChild(total)
            // Não permite enviar uma sacola com peças explicitamente indisponíveis.
            if(resumo.indisponiveis === 0) orcamento.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(criarMensagemSacola())
            orcamento.hidden = resumo.indisponiveis > 0
        }
    }
    if(estavaNoConteudo){
        const equivalente = [...area.querySelectorAll('button')].find(botao => botao.dataset.acao === acaoAnterior && (produtoAnterior ? botao.dataset.produto === produtoAnterior : botao.dataset.item === indiceAnterior) && !botao.disabled)
        ;(equivalente || area.querySelector('button:not(:disabled)') || document.querySelector('#fechar-escolhas')).focus({preventScroll: true})
    }
}

function abrirEscolhas(painel) {
    painelEscolhas = painel
    focoAnterior = document.activeElement
    dialogoEscolhas.classList.toggle('painel-favoritos', painel === 'favoritos')
    document.querySelector('#titulo-escolhas').textContent = painel === 'favoritos' ? 'Seus favoritos' : 'Sua sacola de orçamento'
    document.querySelector('#descricao-escolhas').textContent = painel === 'favoritos' ? 'Guarde as peças que você ama e escolha quais levar para a sacola.' : 'Selecione suas peças para consultar valores e disponibilidade. Adicionar à sacola não conclui uma compra.'
    renderizarEscolhas()
    if(!dialogoEscolhas.open) dialogoEscolhas.showModal()
    document.querySelector('#fechar-escolhas').focus()
}

/* 09. Vistos recentemente */

function validarRecentes(dados) {
    return [...new Set(dados.filter(id => typeof id === 'string').map(resolverProdutoId).filter(id => produtosPorId.has(id)))].slice(0, limiteRecentes)
}

function registrarRecente(id) {
    if(!produtosPorId.has(id)) return
    const lista = [id, ...recentes.filter(anterior => anterior !== id)].slice(0, limiteRecentes)
    if(JSON.stringify(lista) === JSON.stringify(recentes)) return
    recentes = lista
    salvarPreferencia('evelinRecentes', recentes)
    renderizarRecentes()
}

function renderizarRecentes() {
    const area = document.querySelector('#produtos-recentes')
    const ativo = document.activeElement
    const card = ativo?.closest('#produtos-recentes .produto')
    const id = card?.dataset.produto
    const acao = ativo?.dataset.acao
    const tamanho = card?.querySelector('.tamanho-sacola')?.value
    const seletorAtivo = ativo?.classList.contains('tamanho-sacola')
    const whatsappAtivo = ativo?.matches('.botao-whatsapp')
    area.replaceChildren(...recentes.map(id => criarCard(produtosPorId.get(id))))
    document.querySelector('#recentes').hidden = recentes.length === 0
    if(card){
        const novo = [...area.children].find(card => card.dataset.produto === id)
        if(novo){
            const seletor = novo.querySelector('.tamanho-sacola')
            if(seletor) seletor.value = tamanho
            const controle = seletorAtivo ? novo.querySelector('.tamanho-sacola') : whatsappAtivo ? novo.querySelector('.botao-whatsapp') : [...novo.querySelectorAll('[data-acao]')].find(botao => botao.dataset.acao === acao)
            controle?.focus({preventScroll:true})
        }
    }
}

/* 10. Detalhe do produto */

function abrirDetalheProduto(id, variacaoId = null) {
    const alias = consolidadosPorId.get(id)
    id = resolverProdutoId(id)
    const produto = produtosPorId.get(id)
    if(!produto) return
    if(!dialogoDetalhe.open) focoDetalhe = document.activeElement
    document.querySelector('#titulo-detalhe').textContent = produto.nome
    document.querySelector('#conteudo-detalhe').replaceChildren(criarCard(produto, true, alias?.variacaoId || variacaoId))
    document.querySelector('#conteudo-detalhe .abrir-detalhe').disabled = true
    document.querySelector('#status-detalhe').textContent = ''
    document.querySelector('#relacionados').hidden = false
    renderizarRelacionados(produto)
    if(!dialogoDetalhe.open) dialogoDetalhe.showModal()
    document.querySelector('#fechar-detalhe').focus()
    registrarRecente(id)
}

function selecionarRelacionados(produto, limite = 3) {
    const proximas = {
        Vestidos: ['Conjuntos', 'Saias'], Blusas: ['Camisas', 'Blazers', 'Saias'],
        Saias: ['Blusas', 'Camisas'], Conjuntos: ['Vestidos', 'Blazers'],
        Camisas: ['Blusas', 'Blazers'], Blazers: ['Camisas', 'Conjuntos'], Outros: ['Blusas', 'Vestidos']
    }
    const prioridadeCategoria = p => p.categoria === produto.categoria ? 0 : proximas[produto.categoria]?.includes(p.categoria) ? 1 : 2
    return produtos.filter(p => identificarProduto(p) !== identificarProduto(produto))
        .sort((a,b) => prioridadeCategoria(a) - prioridadeCategoria(b) || Number(temEntregaRapida(b)) - Number(temEntregaRapida(a))).slice(0, limite)
}

function renderizarRelacionados(produto) {
    const area = document.querySelector('#produtos-relacionados')
    area.replaceChildren()
    selecionarRelacionados(produto).forEach(p => {
        const botao = document.createElement('button')
        botao.type = 'button'
        botao.className = 'produto-relacionado'
        botao.dataset.acao = 'detalhe'
        botao.dataset.produto = identificarProduto(p)
        botao.setAttribute('aria-label', 'Ver detalhes de ' + p.nome + (temEntregaRapida(p) ? ', entrega rápida' : ''))
        const imagem = document.createElement('img')
        imagem.src = p.imagem
        imagem.alt = p.nome
        imagem.loading = 'lazy'
        const nome = document.createElement('span')
        nome.textContent = p.nome
        botao.append(imagem, nome)
        if(temEntregaRapida(p)){
            const entrega = document.createElement('small')
            entrega.textContent = 'ENTREGA RÁPIDA'
            botao.appendChild(entrega)
        }
        area.appendChild(botao)
    })
}

/* 11. Compartilhamento e links públicos */

function slugProduto(produto) {
    if(typeof produto.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(produto.slug)) return produto.slug
    const base = normalizarTexto(produto.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const iguais = produtos.filter(p => normalizarTexto(p.nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === base)
    const variante = iguais.indexOf(produto)
    // Manter o primeiro link; variantes confirmadas têm link próprio, sem expor códigos internos.
    return variante > 0 ? base + '-' + (variante + 1) : base
}

function mostrarProdutoArquivado(slug) {
    if(!produtosArquivados.some(produto => produto.slug === slug)) return false
    focoDetalhe = botaoAbrirCatalogo
    document.querySelector('#titulo-detalhe').textContent = 'Produto fora do catálogo'
    document.querySelector('#status-detalhe').textContent = ''
    const mensagem = document.createElement('p')
    mensagem.textContent = 'Este produto não está mais disponível no catálogo.'
    const voltar = document.createElement('button')
    voltar.type = 'button'
    voltar.className = 'botao-principal'
    voltar.textContent = 'Voltar ao catálogo'
    voltar.addEventListener('click', () => {
        dialogoDetalhe.close()
        const url = new URL(location.href)
        url.searchParams.delete('produto')
        url.hash = 'catalogo'
        history.replaceState(null, '', url)
        mostrarTodos()
        campoBusca.focus()
    })
    document.querySelector('#conteudo-detalhe').replaceChildren(mensagem, voltar)
    document.querySelector('#produtos-relacionados').replaceChildren()
    document.querySelector('#relacionados').hidden = true
    if(!dialogoDetalhe.open) dialogoDetalhe.showModal()
    document.querySelector('#fechar-detalhe').focus()
    return true
}

function linkProduto(produto) {
    const url = new URL(location.href)
    url.search = ''
    url.hash = ''
    url.searchParams.set('produto', slugProduto(produto))
    return url.href
}

async function compartilharProduto(id) {
    const produto = produtosPorId.get(id)
    if(!produto) return
    registrarRecente(id)
    const dados = {title:'Evelin Boutique Delivery', text:'Olha esta peça da Evelin Boutique Delivery: ' + produto.nome, url:linkProduto(produto)}
    if(typeof navigator.share === 'function'){
        try { await navigator.share(dados); return }
        catch(erro){ if(erro.name === 'AbortError') return }
    }
    const mensagem = dados.text + '\n' + dados.url
    try {
        if(!navigator.clipboard?.writeText) throw new Error('Cópia indisponível')
        await navigator.clipboard.writeText(mensagem)
        avisarPreferencia('Link da peça copiado. Você pode enviá-lo para quem quiser.')
    } catch {
        window.prompt('Copie esta mensagem para compartilhar a peça:', mensagem)
    }
}

/* 12. Mensagens do WhatsApp */

function criarMensagem(produto, tamanho = null, quantidade = 1) {

    produto = produtoDaVariacao(produto, produto?.variacaoId)
    if(!estaDisponivel(produto)) return ''

    let mensagem =
        `Olá! Tenho interesse no ${produto.nome}.`

    if(produto.tamanhos === null){

        mensagem +=
            ` Gostaria de consultar os tamanhos disponíveis.`

    } else {

        mensagem +=
            ` Vi que os tamanhos disponíveis são ${produto.tamanhos.join(', ')}.`
    }

    const valores = obterPrecos(produto)
    if(!valores){

        mensagem +=
            ` Também gostaria de consultar o preço e a disponibilidade.`

    } else {

        mensagem +=
            ` O valor ${valores.promocional !== null ? 'Black Friday (15% OFF)' : 'informado'} é ${moeda(valores.atual)}. Gostaria de consultar a disponibilidade.`
    }

    if(Number.isSafeInteger(quantidade) && quantidade > 1 && quantidade <= 99) mensagem += '\nQuantidade: ' + quantidade
    if(produto.corSelecionada) mensagem += '\nCor: ' + produto.corSelecionada
    if(tamanho && tamanhoValido(produto, tamanho)) mensagem += '\nTamanho escolhido: ' + tamanho
    if(produto.variantGroup || produto.variacaoId) mensagem += '\nProduto escolhido: ' + linkProduto(produto)
    return mensagem
}

function criarMensagemSacola(itens = sacola) {
    if(resumirSacola(itens).indisponiveis > 0) return ''
    const linhas = itens.map(item => {
        const produto = produtoDoItem(item)
        const valores = obterPrecos(produto)
        const preco = valores ? `${valores.promocional !== null ? 'Black Friday: ' : ''}${moeda(valores.atual)} cada; subtotal ${moeda(valores.atual * item.quantidade)}` : 'Consultar preço'
        const identificacao = produto.variantGroup || produto.variacaoId ? '\nProduto escolhido: ' + linkProduto(produto) : ''
        const cor = produto.corSelecionada ? '\nCor: ' + produto.corSelecionada : ''
        return `${item.quantidade}x ${produto.nome} — ${item.tamanho === null ? 'tamanho a consultar' : 'tamanho ' + item.tamanho} — ${preco}` + cor + identificacao
    })
    const resumo = resumirSacola(itens)
    const total = (resumo.consultar ? 'Subtotal das peças com preço confirmado: ' : 'Total das peças: ') + moeda(resumo.total)
    const consulta = resumo.consultar ? '\nHá peças com preço a consultar, não incluídas no subtotal.' : ''
    return 'Olá! Tenho interesse nestas peças da Evelin Boutique Delivery:\n\n' + linhas.join('\n') + '\n\n' + total + consulta + '\nGostaria de confirmar os valores e a disponibilidade dessas peças.'
}

/* 13. Eventos — registrados uma única vez */

campoBusca.addEventListener('input', () => {
    textoBuscaAtual = campoBusca.value
    mostrarProdutos()
})
campoOrdem.addEventListener('change', () => {
    ordemAtual = campoOrdem.value
    campoOrdemPreco.value = ''
    mostrarProdutos()
})
campoOrdemPreco.addEventListener('change', () => {
    ordemAtual = campoOrdemPreco.value || 'original'
    campoOrdem.value = 'original'
    mostrarProdutos()
})
campoTamanho.addEventListener('change', () => {
    tamanhoAtual = campoTamanho.value
    mostrarProdutos()
})
campoEntrega.addEventListener('change', () => {
    entregaAtual = campoEntrega.value
    mostrarProdutos()
})
campoPreco.addEventListener('change', () => {
    faixaPrecoAtual = campoPreco.value
    mostrarProdutos()
})
document.querySelector('#filtros-ativos').addEventListener('click', evento => {
    const botao = evento.target.closest('[data-remover-filtro]')
    if(!botao) return
    const tipo = botao.dataset.removerFiltro
    if(tipo === 'categoria') categoriaAtual = undefined
    if(tipo === 'busca') textoBuscaAtual = campoBusca.value = ''
    if(tipo === 'tamanho') tamanhoAtual = campoTamanho.value = ''
    if(tipo === 'entrega') entregaAtual = campoEntrega.value = ''
    if(tipo === 'preco') faixaPrecoAtual = campoPreco.value = ''
    if(tipo === 'novidades') somenteNovidadesAtual = document.querySelector('#filtro-novidades').checked = false
    if(tipo === 'black-friday') somenteBlackFridayAtual = document.querySelector('#filtro-black-friday').checked = false
    mostrarProdutos()
    document.querySelector('#filtros-ativos button')?.focus()
    if(document.querySelector('#filtros-ativos').hidden) document.querySelector('#limpar-filtros').focus()
})
document.querySelector('#filtro-novidades').addEventListener('change', evento => {
    somenteNovidadesAtual = evento.target.checked
    mostrarProdutos()
})
const filtroBlackFriday = document.querySelector('#filtro-black-friday')
filtroBlackFriday.disabled = !campanhaBlackFriday.ativa
filtroBlackFriday.closest('label').hidden = !campanhaBlackFriday.ativa
filtroBlackFriday.addEventListener('change', evento => {
    somenteBlackFridayAtual = campanhaBlackFriday.ativa && evento.target.checked
    evento.target.checked = somenteBlackFridayAtual
    mostrarProdutos()
})
botaoAbrirCatalogo.addEventListener('click', mostrarTodos)
document.querySelector('#ver-catalogo').addEventListener('click', mostrarTodos)
document.querySelector('#limpar-filtros').addEventListener('click', mostrarTodos)
document.querySelector('#ver-mais-produtos').addEventListener('click', () => {
    limiteVisivel += produtosPorLote
    mostrarProdutos(false)
})

document.querySelectorAll('a[href="#catalogo"]').forEach(link => {
    link.addEventListener('click', () => abrirCatalogo(false))
})

document.querySelector('#abrir-favoritos').addEventListener('click', () => abrirEscolhas('favoritos'))
document.querySelector('#abrir-sacola').addEventListener('click', () => abrirEscolhas('sacola'))
document.querySelector('#fechar-escolhas').addEventListener('click', () => dialogoEscolhas.close())
document.querySelector('#whatsapp-sacola').addEventListener('click', evento => {
    if(resumirSacola().indisponiveis === 0) return
    evento.preventDefault()
    renderizarEscolhas()
    avisarPreferencia('Remova as peças fora de venda para solicitar o orçamento.')
})
dialogoEscolhas.addEventListener('close', () => {
    painelEscolhas = ''
    focoAnterior?.focus({preventScroll: true})
})
// Uma delegação atende também os cards acrescentados pela paginação e os favoritos.
document.addEventListener('click', evento => {
    const link = evento.target.closest('.produto .botao-whatsapp')
    if(link){
        const card = link.closest('.produto')
        const id = card.dataset.produto
        const produto = produtoDaVariacao(produtosPorId.get(id), card.dataset.variacao)
        if(!produto || !estaDisponivel(produto) || link.getAttribute('aria-disabled') === 'true'){ evento.preventDefault(); return }
        link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(criarMensagem(produto, card.querySelector('.tamanho-sacola')?.value || null, Number(card.querySelector('.quantidade-produto input')?.value || 1)))
        // Atualizar a faixa após a ação padrão do link, sem interromper o WhatsApp.
        setTimeout(() => registrarRecente(id), 0)
    }
    const botao = evento.target.closest('button[data-acao]')
    if(!botao || botao.disabled) return
    const acao = botao.dataset.acao
    if(acao === 'detalhe'){
        abrirDetalheProduto(botao.dataset.produto)
        return
    } else if(acao === 'variacao'){
        atualizarVariacaoDoCard(botao.closest('.produto'), botao.dataset.variacao)
        return
    } else if(acao === 'compartilhar'){
        compartilharProduto(botao.dataset.produto)
        return
    } else if(acao === 'favorito'){
        const id = botao.dataset.produto
        if(!produtosPorId.has(id)) return
        if(favoritos.has(id)) favoritos.delete(id)
        else favoritos.add(id)
        salvarPreferencia('evelinFavoritos', [...favoritos])
        atualizarContadoresEscolhas()
        if(dialogoEscolhas.open && painelEscolhas === 'favoritos') renderizarEscolhas()
        registrarRecente(id)
    } else if(acao === 'adicionar-sacola'){
        const card = botao.closest('.produto')
        const id = card.dataset.produto
        const produto = produtoDaVariacao(produtosPorId.get(id), card.dataset.variacao)
        if(!estaDisponivel(produto)) return
        const seletor = card.querySelector('.tamanho-sacola')
        const tamanho = produto.tamanhos === null ? null : seletor.value
        if(!tamanhoValido(produto, tamanho)){
            seletor.reportValidity()
            seletor.focus()
            avisarPreferencia('Escolha um tamanho para adicionar esta peça à sacola.')
            return
        }
        const quantidade = Number(card.querySelector(".quantidade-produto input")?.value || 1)
        if(!Number.isSafeInteger(quantidade) || quantidade < 1 || quantidade > 99) return
        const item = sacola.find(entrada => entrada.id === id && entrada.tamanho === tamanho && entrada.variacaoId === produto.variacaoId)
        if(item){
            if(!Number.isSafeInteger(item.quantidade + 1)) return
            item.quantidade++
        } else sacola.push({id, tamanho, quantidade, ...dadosDaCor(produto)})
        salvarPreferencia('evelinSacola', sacola)
        atualizarContadoresEscolhas()
        if(armazenamentoDisponivel) avisarPreferencia('Peça adicionada à sacola: ' + produto.nome + '.')
    } else if(['aumentar', 'diminuir', 'remover-item'].includes(acao)){
        const indice = Number(botao.dataset.item)
        if(!Number.isInteger(indice) || !sacola[indice]) return
        if(acao !== 'remover-item' && !estaDisponivel(produtosPorId.get(sacola[indice].id))) return
        if(acao === 'remover-item') sacola.splice(indice, 1)
        else if(acao === 'aumentar' && Number.isSafeInteger(sacola[indice].quantidade + 1)) sacola[indice].quantidade++
        else if(acao === 'diminuir' && sacola[indice].quantidade > 1) sacola[indice].quantidade--
        salvarPreferencia('evelinSacola', sacola)
        atualizarContadoresEscolhas()
        renderizarEscolhas()
    }
})
window.addEventListener('storage', evento => {
    if(evento.key !== null && !['evelinFavoritos', 'evelinSacola', 'evelinRecentes'].includes(evento.key)) return
    recentes = validarRecentes(lerPreferencia('evelinRecentes'))
    renderizarRecentes()
    favoritos = validarFavoritos(lerPreferencia('evelinFavoritos'))
    sacola = validarSacola(lerPreferencia('evelinSacola'))
    atualizarContadoresEscolhas()
    if(dialogoEscolhas.open) renderizarEscolhas()
})

// Manter a navegação de Tab dentro do detalhe, inclusive no fechamento do ciclo.
dialogoDetalhe.addEventListener('keydown', evento => {
    if(evento.key !== 'Tab') return
    const controles = [...dialogoDetalhe.querySelectorAll('button, a[href], select, input, [tabindex]')].filter(elemento => !elemento.disabled && elemento.tabIndex >= 0 && elemento.getClientRects().length)
    const primeiro = controles[0]
    const ultimo = controles.at(-1)
    if(evento.shiftKey && document.activeElement === primeiro){ evento.preventDefault(); ultimo?.focus() }
    else if(!evento.shiftKey && document.activeElement === ultimo){ evento.preventDefault(); primeiro?.focus() }
})
document.querySelector('#fechar-detalhe').addEventListener('click', () => dialogoDetalhe.close())
dialogoDetalhe.addEventListener('close', () => {
    if(focoDetalhe?.isConnected) focoDetalhe.focus({preventScroll:true})
    else if(dialogoEscolhas.open){
        document.querySelector('#fechar-escolhas').focus({preventScroll:true})
    } else {
        const id = document.querySelector('#conteudo-detalhe .produto')?.dataset.produto
        const card = [...document.querySelectorAll('#produtos-recentes .produto')].find(card => card.dataset.produto === id)
        card?.querySelector('.abrir-detalhe').focus({preventScroll:true})
    }
})
document.addEventListener('change', evento => {
    if(evento.target.matches('.produto .tamanho-sacola')) registrarRecente(evento.target.closest('.produto').dataset.produto)
})

/* 14. Inicialização */

document.querySelectorAll('.cta-quantidade').forEach(texto => {
    texto.textContent = `${produtos.length} peças no catálogo`
})

renderizarRecentes()
atualizarContadoresEscolhas()

campoTamanho.add(new Option('Todos os tamanhos', ''))
tamanhosDisponiveis.forEach(tamanho => campoTamanho.add(new Option(tamanho, tamanho)))
campoTamanho.add(new Option('Consultar tamanho', 'consultar'))

renderizarProdutos(document.querySelector('#produtos-novidades'), selecionarProdutos(undefined, '', true).sort((a, b) => a.ordemCatalogo - b.ordemCatalogo).slice(0, 6))
criarCategorias()
atualizarFiltrosCatalogo()
if(location.hash === '#catalogo') abrirCatalogo(false)

const slugSolicitado = new URLSearchParams(location.search).get('produto')
if(slugSolicitado){
    const alias = produtosConsolidados.find(alias => alias.slug === slugSolicitado)
    const encontrados = produtos.filter(produto => alias ? identificarProduto(produto) === alias.produtoId : slugProduto(produto) === slugSolicitado)
    if(encontrados.length === 1){
        const produto = encontrados[0]
        mostrarTodos()
        campoBusca.value = produto.nome
        textoBuscaAtual = produto.nome
        mostrarProdutos()
        const card = [...document.querySelectorAll('#produtos-catalogo .produto')].find(card => card.dataset.produto === identificarProduto(produto))
        card?.querySelector('.abrir-detalhe').focus({preventScroll:true})
        abrirDetalheProduto(identificarProduto(produto), alias?.variacaoId)
    } else mostrarProdutoArquivado(slugSolicitado)
}

/* 15. Header recolhível em todas as telas */

function inicializarHeader() {
    const cabecalho = document.querySelector('header')
    const conteudo = document.querySelector('#conteudo-header')
    const controle = document.querySelector('#alternar-header')
    let recolhido = false
    let inicioGesto = null
    let cliqueDoArraste = false

    function atualizarAltura() {
        document.documentElement.style.setProperty('--altura-header', Math.ceil(cabecalho.getBoundingClientRect().height) + 'px')
    }

    function definirRecolhido(valor) {
        if(valor && document.querySelector('dialog[open]')) return
        if(valor && conteudo.contains(document.activeElement)) controle.focus({preventScroll: true})
        recolhido = valor
        cabecalho.classList.toggle('header-recolhido', valor)
        conteudo.inert = valor
        if(valor) conteudo.setAttribute('aria-hidden', 'true')
        else conteudo.removeAttribute('aria-hidden')
        controle.setAttribute('aria-expanded', String(!valor))
        controle.setAttribute('aria-label', valor ? 'Expandir menu' : 'Recolher menu')
        controle.querySelector('.indicador-header').textContent = valor ? '↓' : '↑'
        atualizarAltura()
    }

    function cancelarGesto() {
        const inicio = inicioGesto
        inicioGesto = null
        cabecalho.classList.remove('header-arrastando')
        if(inicio?.captura?.hasPointerCapture(inicio.id)) inicio.captura.releasePointerCapture(inicio.id)
    }

    function finalizarGesto(id, x, y) {
        const inicio = inicioGesto
        cancelarGesto()
        if(!inicio || inicio.id !== id || inicio.recolhido !== recolhido) return false
        const dx = x - inicio.x
        const dy = y - inicio.y
        if(Math.abs(dy) < 50 || Math.abs(dy) < Math.abs(dx) * 1.5) return false
        if(dy < 0 && !recolhido) definirRecolhido(true)
        else if(dy > 0 && recolhido) definirRecolhido(false)
        return inicio.recolhido !== recolhido
    }

    controle.addEventListener('click', () => definirRecolhido(!recolhido))

    // Touch permanece passivo: Pointer Events pode ser cancelado pelo scroll nativo.
    // Os dois tipos de entrada compartilham o mesmo limite e a mesma direção de gesto.
    cabecalho.addEventListener('touchstart', evento => {
        cancelarGesto()
        if(evento.touches.length !== 1 || document.querySelector('dialog[open]')) return
        const toque = evento.touches[0]
        inicioGesto = {id: toque.identifier, x: toque.clientX, y: toque.clientY, recolhido, tipo: 'touch'}
    }, {passive: true})

    cabecalho.addEventListener('touchmove', evento => {
        if(evento.touches.length !== 1) cancelarGesto()
    }, {passive: true})

    cabecalho.addEventListener('touchend', evento => {
        const inicio = inicioGesto
        if(inicio?.tipo !== 'touch') return
        const toque = [...evento.changedTouches].find(t => t.identifier === inicio.id)
        if(toque) finalizarGesto(toque.identifier, toque.clientX, toque.clientY)
        else cancelarGesto()
    }, {passive: true})

    cabecalho.addEventListener('touchcancel', cancelarGesto, {passive: true})

    cabecalho.addEventListener('pointerdown', evento => {
        if(evento.pointerType === 'touch' || !evento.isPrimary || evento.button !== 0) return
        if(document.querySelector('dialog[open]')) return
        const naAlca = controle.contains(evento.target)
        if(!naAlca && evento.target.closest('a, button, input, select, textarea, img, [role="button"], [contenteditable]')) return
        cancelarGesto()
        const captura = naAlca ? controle : cabecalho
        inicioGesto = {id: evento.pointerId, x: evento.clientX, y: evento.clientY, recolhido, tipo: 'pointer', captura}
        cabecalho.classList.add('header-arrastando')
        captura.setPointerCapture(evento.pointerId)
    })

    cabecalho.addEventListener('pointerup', evento => {
        if(inicioGesto?.tipo !== 'pointer' || inicioGesto.id !== evento.pointerId) return
        const deslocamento = Math.hypot(evento.clientX - inicioGesto.x, evento.clientY - inicioGesto.y)
        const mudou = finalizarGesto(evento.pointerId, evento.clientX, evento.clientY)
        if(mudou || deslocamento > 8){
            // Um arraste ignorado pelo limiar também não deve virar um click na seta.
            cliqueDoArraste = true
            setTimeout(() => { cliqueDoArraste = false }, 0)
        }
    })

    cabecalho.addEventListener('click', evento => {
        if(!cliqueDoArraste) return
        cliqueDoArraste = false
        evento.preventDefault()
        evento.stopPropagation()
    }, true)
    cabecalho.addEventListener('pointercancel', evento => {
        if(inicioGesto?.tipo === 'pointer' && inicioGesto.id === evento.pointerId) cancelarGesto()
    })
    cabecalho.addEventListener('lostpointercapture', evento => {
        if(inicioGesto?.tipo === 'pointer' && inicioGesto.id === evento.pointerId) cancelarGesto()
    })
    window.addEventListener('blur', cancelarGesto)
    window.addEventListener('resize', cancelarGesto, {passive: true})
    if(typeof ResizeObserver === 'function'){
        new ResizeObserver(atualizarAltura).observe(cabecalho)
    } else {
        window.addEventListener('resize', atualizarAltura, {passive: true})
        conteudo.addEventListener('transitionend', atualizarAltura)
    }
    cabecalho.classList.add('header-recolhivel')
    controle.hidden = false
    definirRecolhido(false)
}

inicializarHeader()

/* Experiência de loja: controles complementares, sem duplicar estado do catálogo. */
function sincronizarChipsTamanho(card) {
 const area=card.querySelector('.chips-tamanho'),select=card.querySelector('.tamanho-sacola')
 if(!area)return
 const existing=[...area.querySelectorAll('button')],values=[...select.options].map(o=>o.value).filter(Boolean)
 if(existing.length===values.length&&existing.every((b,i)=>b.textContent===values[i])){existing.forEach(b=>b.setAttribute('aria-pressed',String(select.value===b.textContent)));return}
 area.replaceChildren()
 for(const option of select.options){if(!option.value)continue;const button=document.createElement('button');button.type='button';button.textContent=option.value;button.setAttribute('aria-pressed',String(select.value===option.value));button.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));sincronizarChipsTamanho(card)});area.appendChild(button)}
}
const filtrosLoja=document.querySelector('#dialogo-filtros'),alvoFiltros=document.querySelector('#conteudo-filtros'),filtrosMovidos=[]
function organizarFiltrosLoja(){
 if(innerWidth<=768 && !filtrosMovidos.length){for(const node of document.querySelectorAll('.catalogo-controles > :not(.controle-busca),#filtros-categorias,.filtros-especiais')){const marker=document.createComment('posição dos filtros');node.before(marker);filtrosMovidos.push({node,marker});alvoFiltros.appendChild(node)}}
 else if(innerWidth>768 && filtrosMovidos.length){if(filtrosLoja.open)filtrosLoja.close();for(const {node,marker} of filtrosMovidos){marker.replaceWith(node)}filtrosMovidos.length=0}
}
document.querySelector('#abrir-filtros').addEventListener('click',()=>filtrosLoja.showModal())
document.addEventListener('click',event=>{
 const action=event.target.closest('[data-loja]')?.dataset.loja
 if(action==='fechar-filtros')filtrosLoja.close()
 if(action==='catalogo'){if(dialogoEscolhas.open)dialogoEscolhas.close();mostrarTodos()}
 if(action==='novidades'){mostrarTodos();document.querySelector('#filtro-novidades').checked=true;document.querySelector('#filtro-novidades').dispatchEvent(new Event('change',{bubbles:true}))}
 if(action==='entrega'){mostrarTodos();campoEntrega.value='entrega-rapida';campoEntrega.dispatchEvent(new Event('change',{bubbles:true}))}
 if(action==='favoritos')document.querySelector('#abrir-favoritos').click()
 if(action==='sacola')document.querySelector('#abrir-sacola').click()
 const step=event.target.closest('[data-quantidade]');if(step){const input=step.parentElement.querySelector('input');input.value=String(Math.min(99,Math.max(1,Number(input.value||1)+Number(step.dataset.quantidade))));input.dispatchEvent(new Event('change',{bubbles:true}))}
})
addEventListener('resize',organizarFiltrosLoja);organizarFiltrosLoja()
const sincronizarControlesLoja=()=>{for(const type of ['favoritos','sacola'])document.querySelector('[data-contador-mobile="'+type+'"]').textContent=document.querySelector('#contador-'+type).textContent;const n=document.querySelector('#filtros-ativos').querySelectorAll('button').length;document.querySelector('#abrir-filtros').textContent='Filtrar'+(n?' ('+n+')':'')}
new MutationObserver(sincronizarControlesLoja).observe(document.querySelector('#filtros-ativos'),{childList:true})
for(const type of ['favoritos','sacola'])new MutationObserver(sincronizarControlesLoja).observe(document.querySelector('#contador-'+type),{childList:true,subtree:true})
sincronizarControlesLoja()
renderizarProdutos(document.querySelector('#produtos-entrega'),produtos.filter(p=>p.entregaRapida).slice(0,3))

document.querySelector('.busca-header').addEventListener('submit',event=>{event.preventDefault();mostrarTodos();campoBusca.value=document.querySelector('#busca-header').value;campoBusca.dispatchEvent(new Event('input',{bubbles:true}));campoBusca.focus()})

document.addEventListener('change',event=>{const card=event.target.closest('.produto');if(!card||!event.target.matches('.tamanho-sacola,.quantidade-produto input'))return;const product=produtoDaVariacao(produtosPorId.get(card.dataset.produto),card.dataset.variacao),quantity=Number(card.querySelector('.quantidade-produto input')?.value||1);card.querySelector('.botao-whatsapp').href='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(criarMensagem(product,card.querySelector('.tamanho-sacola').value||null,quantity));sincronizarChipsTamanho(card)})

/* Hero: usa exatamente a mesma coleção que alimenta os cards Novo. */
function selecionarDestaquesHero(lista) {
    const recentes = lista.filter(p => p.novidade && p.imagem && !p.imagemCompartilhada)
        .sort((a,b) => (a.ordemCatalogo ?? Infinity) - (b.ordemCatalogo ?? Infinity))
    const fortes = recentes.filter(p => ['Vestidos','Conjuntos'].includes(p.categoria) && Number.isFinite(produtoDaVariacao(p).precoRegular))
    return (fortes.length >= 3 ? fortes : recentes).slice(0,5)
}

// Mapeamento visual revisado. O SHA-256 se refere aos bytes da foto exibida.
const paletasHero = {
    'modelo:eea5c86b9b9da8f85c34172a': {foto:'vestido-carmita-81477ad2e932.jpg', sha256:'81477ad2e9324adf50141f786a2742d6e18257d6cf1e3c1611e79ab0d7a25cdd', tecido:'#791F2C'},
    'modelo:cbab30bc0b6866572d85a5f3': {foto:'vestido-daniele-00fe1cab112e.jpg', sha256:'00fe1cab112e74fbb7bcb4cf61a90612c8487da2d1472901ae89496f917f130f', tecido:'#B99365'},
    'modelo:9cf246eceacbde52834076f1': {foto:'vestido-olivia-a05506a24c87.jpg', sha256:'a05506a24c876afa5aa71a87d87e6357a32fd483aa805086bcdbfabe14254879', tecido:'#8C1851'},
    'modelo:5a80c5e5eebd3ad8f2b78098': {foto:'vestido-leticia-141ce808012a.jpg', sha256:'141ce808012ae36647818e2bf1311cc2a3efaa1ef32aa499937b22662a412951', tecido:'#CBAD8F'},
    'modelo:fa1e4c759e4cb786adecdaec': {foto:'vestido-melania-73be67480894.jpg', sha256:'73be67480894b0f28c10f15c7651e6217f20c9ee03dd0369d5407a39a3123bf3', tecido:'#18362E'}
}
const paletaNeutraHero = {fundo:'#F1E5DF'}

function canaisHero(cor) {
    return [1,3,5].map(i=>parseInt(cor.slice(i,i+2),16))
}

function textoSobreFundoHero(canais) {
    const linear=canais.map(c=>c/255).map(c=>c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4)
    const luminancia=.2126*linear[0]+.7152*linear[1]+.0722*linear[2]
    // Escolher a maior razão garante pelo menos 4,5:1 para qualquer fundo opaco.
    return (luminancia+.05)/.05 >= 1.05/(luminancia+.05) ? '#000000' : '#FFFFFF'
}

function corSuaveHero(imagem, categoria) {
    // Fotografias verticais com a peça centrada. Em outros enquadramentos, usar o neutro.
    if(!imagem.naturalWidth || imagem.naturalHeight / imagem.naturalWidth < 1.25) return paletaNeutraHero
    const largura=40, altura=48
    const canvas=document.createElement('canvas')
    canvas.width=largura; canvas.height=altura
    const contexto=canvas.getContext('2d',{willReadFrequently:true})
    if(!contexto) return paletaNeutraHero
    try {
        contexto.drawImage(imagem,0,0,largura,altura)
        const pixels=contexto.getImageData(0,0,largura,altura).data
        const faixas=categoria==='Saias' ? [[.45,.56],[.57,.68]]
            : ['Vestidos','Conjuntos','Outros'].includes(categoria) ? [[.34,.44],[.46,.56]]
            : [[.30,.38],[.39,.47]]
        const amostrar=(inicio,fim,cima,baixo)=>{
            const cores=[]
            for(let y=Math.ceil(cima*altura);y<baixo*altura;y++){
                for(let x=Math.ceil(inicio*largura);x<fim*largura;x++){
                    const i=(y*largura+x)*4
                    if(pixels[i+3]>240)cores.push([pixels[i],pixels[i+1],pixels[i+2]])
                }
            }
            return cores
        }
        const centro=faixas.map(([a,b])=>amostrar(.40,.60,a,b))
        const laterais=faixas.flatMap(([a,b])=>[...amostrar(.06,.22,a,b),...amostrar(.78,.94,a,b)])
        if(centro.some(faixa=>faixa.length<20) || laterais.length<20)return paletaNeutraHero
        const distancia=(a,b)=>Math.hypot(...a.map((canal,i)=>canal-b[i]))
        const vizinhas=(lista,cor)=>lista.filter(pixel=>distancia(pixel,cor)<=34)
        const candidatas=centro[0].filter(([r,g,b])=>{
            const max=Math.max(r,g,b), min=Math.min(r,g,b)
            // Tons quentes próximos de pele ou iluminação são ambíguos sem segmentação.
            return max>=26 && max<236 && max-min>=15 && !(r>=g && g>b && r-g<55)
        })
        let melhor=null
        for(const cor of candidatas){
            const grupos=centro.map(faixa=>vizinhas(faixa,cor))
            const proporcao=Math.min(...grupos.map((grupo,i)=>grupo.length/centro[i].length))
            const cenario=vizinhas(laterais,cor).length/laterais.length
            const score=proporcao-cenario
            if(proporcao>=.46 && cenario<=.20 && (!melhor || score>melhor.score))melhor={grupos,score}
        }
        if(!melhor)return paletaNeutraHero
        const tecido=melhor.grupos.flat()
        const media=[0,1,2].map(i=>tecido.reduce((soma,cor)=>soma+cor[i],0)/tecido.length)
        const hexadecimal=canais=>'#'+canais.map(c=>Math.round(c).toString(16).padStart(2,'0')).join('')
        return {fundo:hexadecimal(media)}
    } catch {return paletaNeutraHero}
}

async function paletaDaFotoHero(produto, imagem) {
    const revisada=paletasHero[produto.identityKey]
    const caminho=new URL(imagem.src).pathname
    if(revisada && caminho.endsWith('/assets/imagens/produtos/'+revisada.foto)){
        try {
            const resposta=await fetch(imagem.src,{cache:'force-cache'})
            if(resposta.ok){
                const bytes=await resposta.arrayBuffer()
                const hash=await crypto.subtle.digest('SHA-256',bytes)
                const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')
                if(hex===revisada.sha256)return {fundo:revisada.tecido}
            }
        } catch { /* Uma foto sem verificação usa o mesmo caminho das futuras coleções. */ }
    }
    return corSuaveHero(imagem,produto.categoria)
}

function inicializarCarrosselHero() {
    const area=document.querySelector('#inicio'), slides=selecionarDestaquesHero(produtos)
    if(!slides.length){area.querySelector('.hero-midia').hidden=true;area.querySelector('#hero-produto').hidden=true;return}
    const controles=area.querySelector('.hero-controles'), indicadores=area.querySelector('#hero-indicadores')
    const texto=area.querySelector('#hero-produto')
    const status=area.querySelector('#hero-status'), reduz=matchMedia('(prefers-reduced-motion: reduce)')
    let atual=0, pedido=0, visivel=true, progresso=null, mouseNaFoto=false, usandoTeclado=false
    const paletasPorFoto=new Map()
    let corAtual=canaisHero(paletaNeutraHero.fundo), quadroFundo
    function mudarFundo(fundo){
        cancelAnimationFrame(quadroFundo)
        const origem=corAtual, destino=canaisHero(fundo)
        const inicio=performance.now()
        const renderizar=(agora)=>{
            const tempo=reduz.matches ? 1 : Math.min(1,Math.max(0,(agora-inicio)/600))
            const peso=tempo*tempo*(3-2*tempo)
            corAtual=origem.map((canal,i)=>Math.round(canal+(destino[i]-canal)*peso))
            // Trocar o texto no mesmo quadro evita perda de contraste durante a transição.
            area.style.setProperty('--hero-fundo',tempo===1 ? fundo : 'rgb('+corAtual.join(',')+')')
            area.style.setProperty('--hero-texto-cor',textoSobreFundoHero(corAtual))
            if(tempo<1)quadroFundo=requestAnimationFrame(renderizar)
        }
        renderizar(inicio)
    }
    const botoes=slides.map((p,i)=>{
        const button=document.createElement('button')
        button.type='button';button.setAttribute('aria-label','Mostrar '+p.nome+' — '+(i+1)+' de '+slides.length)
        const barra=document.createElement('span'), preenchimento=document.createElement('span')
        barra.className='hero-barra';barra.setAttribute('aria-hidden','true')
        preenchimento.className='hero-progresso'
        barra.append(preenchimento);button.append(barra)
        button.addEventListener('click',()=>mostrar(i,true))
        indicadores.appendChild(button);return button
    })
    function suspenderRotacao(){
        const foco=area.contains(document.activeElement) && (usandoTeclado || document.activeElement.matches(':focus-visible'))
        return !visivel || document.hidden || reduz.matches || foco || mouseNaFoto
    }
    function sincronizarProgresso(){
        if(!progresso || progresso.playState==='finished')return
        if(suspenderRotacao())progresso.pause()
        else progresso.play()
    }
    function iniciarProgresso(){
        progresso?.cancel()
        progresso=null
        if(reduz.matches || slides.length<2)return
        progresso=botoes[atual].querySelector('.hero-progresso').animate(
            [{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:5000,fill:'forwards'})
        const versao=pedido
        progresso.onfinish=()=>{
            if(versao===pedido)mostrar(atual+1,false,true)
        }
        sincronizarProgresso()
    }
    async function mostrar(index,manual=false,automatica=false){
        if(manual)progresso?.pause()
        const versao=++pedido, destino=(index+slides.length)%slides.length, p=slides[destino]
        const imagem=new Image();imagem.fetchPriority=destino===0?'high':'auto';imagem.src=produtoDaVariacao(p).imagem
        try{await imagem.decode()}catch{if(versao===pedido && area.dataset.heroIndex!==undefined)iniciarProgresso();return}
        const chave=p.identityKey+'|'+imagem.src
        if(!paletasPorFoto.has(chave))paletasPorFoto.set(chave,paletaDaFotoHero(p,imagem))
        const paleta=await paletasPorFoto.get(chave)
        if(versao!==pedido)return
        if(automatica && suspenderRotacao()){
            iniciarProgresso();return
        }
        const anterior=area.querySelector('.hero-ativa'), proxima=area.querySelector('.hero-reserva')
        proxima.src=imagem.src;proxima.alt=p.nome;proxima.removeAttribute('aria-hidden')
        anterior.setAttribute('aria-hidden','true');anterior.alt=''
        anterior.classList.replace('hero-ativa','hero-reserva');proxima.classList.replace('hero-reserva','hero-ativa')
        atual=destino;area.dataset.heroIndex=String(atual);area.dataset.heroProduto=p.identityKey
        mudarFundo(paleta.fundo)
        texto.textContent=p.nome+' · '+(atual+1)+' / '+slides.length
        if(manual)status.textContent='Destaque '+(atual+1)+' de '+slides.length+': '+p.nome
        botoes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===atual)))
        iniciarProgresso()
    }
    area.querySelector('#hero-anterior').addEventListener('click',()=>mostrar(atual-1,true))
    area.querySelector('#hero-proximo').addEventListener('click',()=>mostrar(atual+1,true))
    area.addEventListener('focusin',sincronizarProgresso)
    area.addEventListener('focusout',()=>queueMicrotask(()=>{
        if(!area.contains(document.activeElement))usandoTeclado=false
        sincronizarProgresso()
    }))
    area.addEventListener('pointerdown',()=>{usandoTeclado=false})
    const midia=area.querySelector('.hero-midia')
    midia.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){mouseNaFoto=true;sincronizarProgresso()}})
    midia.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){mouseNaFoto=false;sincronizarProgresso()}})
    area.addEventListener('keydown',event=>{
        if(!['ArrowLeft','ArrowRight'].includes(event.key))return
        usandoTeclado=true
        event.preventDefault();mostrar(atual+(event.key==='ArrowRight'?1:-1),true)
    })
    let inicio=null
    area.querySelector('.hero-midia').addEventListener('touchstart',event=>{const t=event.touches[0];inicio={x:t.clientX,y:t.clientY}},{passive:true})
    area.querySelector('.hero-midia').addEventListener('touchend',event=>{
        if(!inicio)return
        const t=event.changedTouches[0],dx=t.clientX-inicio.x,dy=t.clientY-inicio.y;inicio=null
        if(Math.abs(dx)>=50 && Math.abs(dx)>Math.abs(dy)*1.5)mostrar(atual+(dx<0?1:-1),true)
    },{passive:true})
    document.addEventListener('visibilitychange',sincronizarProgresso)
    reduz.addEventListener('change',()=>{if(area.dataset.heroIndex!==undefined)iniciarProgresso()})
    if(typeof IntersectionObserver==='function')
        new IntersectionObserver(entries=>{visivel=entries[0].isIntersecting;sincronizarProgresso()}).observe(area)
    controles.hidden=slides.length<2
    mostrar(0)
}
inicializarCarrosselHero()
