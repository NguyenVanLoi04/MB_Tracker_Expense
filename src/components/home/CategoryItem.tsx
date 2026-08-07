import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { ICategory } from "../../interfaces/category/interface";
import { Icon } from "../common/Icon";

interface CategoryItemProps {
  category: ICategory;
  isActive: boolean;
  onPress: (id: number) => void;
}

export const CategoryItem = React.memo(
  ({ category, isActive, onPress }: CategoryItemProps) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.categoryItem,
          isActive && styles.categoryItemActive,
          isActive && {
            borderColor: category.color,
            backgroundColor: category.color + "12", // 7% opacity tint background for active state
          },
        ]}
        onPress={() => onPress(category.id)}
      >
        <Icon
          name={category.icon}
          size={24}
          color={isActive ? category.color : COLORS.gray[600]}
        />
        <Text
          numberOfLines={1}
          style={[
            styles.categoryLabel,
            isActive && {
              color: category.color,
              fontWeight: "700",
            },
          ]}
        >
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  }
);

CategoryItem.displayName = "CategoryItem";

const styles = StyleSheet.create({
  categoryItem: {
    width: "23%", // 4 items = 92% width
    aspectRatio: 1,
    backgroundColor: COLORS.gray[50],
    borderRadius: RADIUS.lg,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xs,
    borderWidth: 1.5,
    borderColor: COLORS.gray[200],
  },
  categoryItemActive: {
    ...SHADOWS.sm,
  },
  categoryLabel: {
    fontSize: 11,
    marginTop: 6,
    fontWeight: "600",
    color: COLORS.gray[600],
    textAlign: "center",
  },
});
