-- CreateTable
CREATE TABLE `usuario` (
    `idusuario` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`idusuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `order` (
    `idcarrito` INTEGER NOT NULL AUTO_INCREMENT,
    `idusuario` INTEGER NOT NULL,
    `fechacreacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fechaactualizacion` DATETIME(3) NOT NULL,
    `totalcompra` DOUBLE NOT NULL,

    PRIMARY KEY (`idcarrito`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `orderitems` (
    `iddetalle` INTEGER NOT NULL AUTO_INCREMENT,
    `idcarrito` INTEGER NOT NULL,
    `idproducto` INTEGER NOT NULL,
    `sku` VARCHAR(191) NOT NULL,
    `precio` DOUBLE NOT NULL,

    PRIMARY KEY (`iddetalle`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `order` ADD CONSTRAINT `order_idusuario_fkey` FOREIGN KEY (`idusuario`) REFERENCES `usuario`(`idusuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orderitems` ADD CONSTRAINT `orderitems_idcarrito_fkey` FOREIGN KEY (`idcarrito`) REFERENCES `order`(`idcarrito`) ON DELETE RESTRICT ON UPDATE CASCADE;
