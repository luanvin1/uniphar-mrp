import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AccessInfo {
    status: AccessStatus;
    principal: Principal;
    displayName?: string;
    approvedAt?: Timestamp;
    createdAt: Timestamp;
    role: AppRole;
    department: string;
}
export interface AccessRecord {
    status: AccessStatus;
    principal: Principal;
    displayName?: string;
    approvedAt?: Timestamp;
    createdAt: Timestamp;
    role: AppRole;
    department: string;
}
export interface BomComponente {
    quantidade: bigint;
    insumoId: Id;
}
export interface Calendario {
    id: Id;
    horasPorDia: bigint;
    nome: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    diasUteis: bigint;
}
export interface CalendarioInput {
    horasPorDia: bigint;
    nome: string;
    diasUteis: bigint;
}
export interface Cell {
    value: Value;
    name: string;
}
export type Error_ = {
    __kind__: "FrontendOriginsNotConfigured";
    FrontendOriginsNotConfigured: null;
} | {
    __kind__: "MixedSsoSources";
    MixedSsoSources: {
        otherKeys: Array<string>;
        ssoKeys: Array<string>;
    };
} | {
    __kind__: "Stale";
    Stale: {
        ageNs: bigint;
    };
} | {
    __kind__: "MalformedCandid";
    MalformedCandid: null;
} | {
    __kind__: "AmbiguousAttribute";
    AmbiguousAttribute: {
        field: string;
        sources: Array<string>;
    };
} | {
    __kind__: "NoAttributes";
    NoAttributes: null;
} | {
    __kind__: "UnknownNonce";
    UnknownNonce: null;
} | {
    __kind__: "UntrustedSsoSource";
    UntrustedSsoSource: {
        domain: string;
    };
} | {
    __kind__: "MissingField";
    MissingField: string;
} | {
    __kind__: "FrontendOriginMismatch";
    FrontendOriginMismatch: {
        got: string;
        expected: Array<string>;
    };
};
export interface EstruturaBom {
    id: Id;
    createdAt: Timestamp;
    produtoId: Id;
    componentes: Array<BomComponente>;
    updatedAt: Timestamp;
}
export interface Fornecedor {
    id: Id;
    contato: string;
    cnpj: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    razaoSocial: string;
}
export interface FornecedorInput {
    contato: string;
    cnpj: string;
    razaoSocial: string;
}
export type Id = bigint;
export interface Insumo {
    id: Id;
    estoqueMinimo: bigint;
    descricao: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    unidade: string;
    codigo: string;
}
export interface InsumoInput {
    estoqueMinimo: bigint;
    descricao: string;
    unidade: string;
    codigo: string;
}
export interface LinhaProducao {
    id: Id;
    descricao: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    codigo: string;
}
export interface LinhaProducaoInput {
    descricao: string;
    codigo: string;
}
export interface Produto {
    id: Id;
    status: ProdutoStatus;
    descricao: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    unidade: string;
    codigo: string;
}
export interface ProdutoInput {
    status: ProdutoStatus;
    descricao: string;
    unidade: string;
    codigo: string;
}
export type Result = {
    __kind__: "ok";
    ok: Produto;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: LinhaProducao;
} | {
    __kind__: "err";
    err: string;
};
export type Result_2 = {
    __kind__: "ok";
    ok: Insumo;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: Fornecedor;
} | {
    __kind__: "err";
    err: string;
};
export type Result_4 = {
    __kind__: "ok";
    ok: Calendario;
} | {
    __kind__: "err";
    err: string;
};
export type Result_5 = {
    __kind__: "ok";
    ok: EstruturaBom;
} | {
    __kind__: "err";
    err: string;
};
export type Result_6 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export type Result_7 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export interface Result__1 {
    hasMore: boolean;
    rows: Array<Array<Cell>>;
}
export type Timestamp = bigint;
export type Value = {
    __kind__: "int";
    int: bigint;
} | {
    __kind__: "nat";
    nat: bigint;
} | {
    __kind__: "float";
    float: number;
} | {
    __kind__: "bool";
    bool: boolean;
} | {
    __kind__: "null";
    null: null;
} | {
    __kind__: "text";
    text: string;
};
export enum AccessStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum AppRole {
    admin = "admin",
    user = "user"
}
export enum ProdutoStatus {
    ativo = "ativo",
    inativo = "inativo"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    /**
     * / Admin only: approve a principal with a department.
     */
    approveAccess(target: Principal, department: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCalendario(input: CalendarioInput): Promise<Result_4>;
    createFornecedor(input: FornecedorInput): Promise<Result_3>;
    createInsumo(input: InsumoInput): Promise<Result_2>;
    createLinha(input: LinhaProducaoInput): Promise<Result_1>;
    createProduto(input: ProdutoInput): Promise<Result>;
    deleteBom(produtoId: Id): Promise<Result_6>;
    deleteCalendario(id: Id): Promise<Result_6>;
    deleteFornecedor(id: Id): Promise<Result_6>;
    deleteInsumo(id: Id): Promise<Result_6>;
    deleteLinha(id: Id): Promise<Result_6>;
    deleteProduto(id: Id): Promise<Result_6>;
    execute(qJson: string): Promise<Result__1>;
    getApiDoc(): Promise<string>;
    getBom(produtoId: Id): Promise<EstruturaBom | null>;
    getCallerUserRole(): Promise<UserRole>;
    /**
     * / Returns the caller's access info, creating a pending record on first call.
     * / The first caller becomes admin, auto-approved.
     */
    getMyAccess(): Promise<AccessInfo>;
    isCallerAdmin(): Promise<boolean>;
    /**
     * / Admin only: every access record, newest first.
     */
    listAccessRequests(): Promise<Array<AccessRecord>>;
    listBoms(): Promise<Array<EstruturaBom>>;
    listCalendarios(): Promise<Array<Calendario>>;
    /**
     * / The fixed department list.
     */
    listDepartments(): Promise<Array<string>>;
    listFornecedores(): Promise<Array<Fornecedor>>;
    listInsumos(): Promise<Array<Insumo>>;
    listLinhas(): Promise<Array<LinhaProducao>>;
    listProdutos(): Promise<Array<Produto>>;
    /**
     * / Admin only: reject a principal.
     */
    rejectAccess(target: Principal): Promise<void>;
    saveBom(produtoId: Id, componentes: Array<BomComponente>): Promise<Result_5>;
    schema(): Promise<string>;
    updateCalendario(id: Id, input: CalendarioInput): Promise<Result_4>;
    updateFornecedor(id: Id, input: FornecedorInput): Promise<Result_3>;
    updateInsumo(id: Id, input: InsumoInput): Promise<Result_2>;
    updateLinha(id: Id, input: LinhaProducaoInput): Promise<Result_1>;
    updateProduto(id: Id, input: ProdutoInput): Promise<Result>;
}
