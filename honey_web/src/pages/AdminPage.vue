<script setup lang="ts">
import BasicLayout from '@/layouts/BasicLayout.vue';
import {
  House,
  CloudCog,
  GlobeLock,
  MonitorCog,
  ShieldAlert,
  Workflow,
  User2,
} from "@lucide/vue";

const menuList = [
  { key: "/", title: "Home", icon: House, href: "/" },
  { key: "/alert", title: "Alert", icon: ShieldAlert, href: "/alert" },
  { key: "/node", title: "Node", icon: Workflow, href: "/node" },
  { key: "4", title: "Network", icon: CloudCog, href: "/network" },
  { key: "5", title: "Virtual", icon: GlobeLock, href: "/virtual" },
  { key: "6", title: "System", icon: MonitorCog, children: [
      { key: "6_1", title: 'User', icon: User2, href: '/user' }
    ]
  },
];
</script>

<template>
    <BasicLayout :menuList="menuList"/>
</template>
