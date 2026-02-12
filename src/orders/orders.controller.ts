import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    create(@Body() orderData: Partial<Order>): Promise<Order> {
        return this.ordersService.create(orderData);
    }

    @Get('user/:userId')
    findAllByUser(@Param('userId') userId: number): Promise<Order[]> {
        return this.ordersService.findAllByUser(userId);
    }
}
