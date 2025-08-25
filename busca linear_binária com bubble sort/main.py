def bubble_sort(lista):
    n = len(lista)
    for i in range(n):
        for j in range(0, n - i - 1):
            if lista[j] > lista[j + 1]:
                lista[j], lista[j + 1] = lista[j + 1], lista[j]
    return lista


def busca_linear(lista, item):
    for i in range(len(lista)):
        if lista[i] == item:
            return i
    return -1


def busca_binaria(lista, item):
    inicio = 0
    fim = len(lista) - 1
    while inicio <= fim:
        meio = (inicio + fim) // 2
        if lista[meio] == item:
            return meio
        elif lista[meio] < item:
            inicio = meio + 1
        else:
            fim = meio - 1
    return -1


print("=== SISTEMA DE BUSCA EM LISTA ===")
lista = input("Digite os itens da lista separados por vírgula: ").split(",")

lista = [x.strip() for x in lista]

# Ordenando
lista = bubble_sort(lista)
print("\nLista ordenada automaticamente:", lista)

while True:
    print("\nEscolha uma opção:")
    print("1 - Buscar item (Busca Linear)")
    print("2 - Buscar item (Busca Binária)")
    print("0 - Sair")
    opcao = input("Opção: ")

    if opcao == "1":
        item = input("Digite o item para buscar: ")
        pos = busca_linear(lista, item)
        if pos != -1:
            print(f"{item} encontrado na posição {pos} (lista ordenada)")
        else:
            print(f"{item} não encontrado.")

    elif opcao == "2":
        item = input("Digite o item para buscar: ")
        pos = busca_binaria(lista, item)
        if pos != -1:
            print(f"{item} encontrado na posição {pos} (lista ordenada)")
        else:
            print(f"{item} não encontrado.")

    elif opcao == "0":
        print("Saindo... Obrigado por usar o programa!")
        break

    else:
        print("Opção inválida, tente novamente.")

