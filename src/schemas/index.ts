import { z } from "zod"

export const SearchSchema = z.object({
    search: z.string().trim().min(1, {message: 'La búsqueda no pude ir vacia'})
})

export const SucursalSchema = z.object({
    name: z.string().trim().min(1, { message: 'El nombre de la sucursal no puede ir vacio'})
})

export const EmpleadoSchema = z.object({
    nombre: z.string().trim().min(1, { message: 'El nombre del empleado no puede ir vacio'}),
    puesto: z.string().trim().min(1, { message: 'El puesto no puede ir vacio'}),
    sucursalId: z.string().trim().transform((value) => parseInt(value)) 
        .refine((value) => value > 0, { message: 'La sucursal es obligatoria' })
        .or(z.number().min(1, {message: 'La sucursal es Obligatoria' })),
})

export const ClienteSchema = z.object({
    nombre: z.string().trim().min(1, { message: 'El nombre del empleado no puede ir vacio'}),
    direccion: z.string().trim().min(1, { message: 'La dirección no puede ir vacio'}),
    telefono: z.string().trim().min(1, { message: 'LEl telefono no puede ir vacio'}).regex(/^[\d\s()+-]+$/, {message: 'El teléfono contiene caracteres no válidos'})
        .refine((value) => value.replace(/\D/g, '').length === 10, {message: 'El teléfono debe contener 10 dígitos'})
})

export const OrdenesSchema = z.object({
    ot: z.coerce.number().int({ message: 'La orden de trabajo debe ser un número entero' }).min(1, { message: 'La orden de trabajo debe ser mayor a 0' }),
    clienteId: z.string().trim().transform((value) => parseInt(value)) 
        .refine((value) => value > 0, { message: 'El cliente es obligatoria' })
        .or(z.number().min(1, {message: 'El cliente es Obligatoria' })),
    empleadoId: z.string().trim().transform((value) => parseInt(value)) 
        .refine((value) => value > 0, { message: 'El empleado es obligatorio' })
        .or(z.number().min(1, {message: 'El empleado es Obligatorio' })),
})

export const OrdenDetailSchema = z.object({
    comentarios: z.string().trim().min(1, { message: 'El comntario no puede ir vacio'}),
    trabajoId: z.string().trim().transform((value) => parseInt(value)) 
        .refine((value) => value > 0, { message: 'El folio de orden de trabajo es obligatorio' })
        .or(z.number().min(1, {message: 'El folio de orden de trabajo es Obligatorio' }))
})

export const UsuarioSchema = z.object({
    nombre: z.string().trim().min(1, { message: 'El nombre del usuario no puede ir vacio'}),
    usuario: z.string().trim().min(1, { message: 'El usuario no puede ir vacio'}),
    rol: z.enum(["ADMIN", "USUARIO"]),
    sucursalId: z.string().trim().transform((value) => parseInt(value)) 
        .refine((value) => value > 0, { message: 'La sucursal es obligatoria' })
        .or(z.number().min(1, {message: 'La sucursal es Obligatoria' })),
})

export const CreateUsuarioSchema = UsuarioSchema.extend({
  password: z.string().min(6, {message: "La contraseña debe tener al menos 6 caracteres"}),
});